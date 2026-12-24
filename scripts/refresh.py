"""Check official US programs, find new benefits and build the static catalog."""
import html
import json
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, date
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request
from urllib.error import HTTPError
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
PACK = "https://education.github.com/pack"
BENEFITS = "https://github.com/settings/education/benefits"
DOCUMENTS = {"https://ai.google.dev/gemini-api/docs/pricing": "https://aistudio.google.com/docs/pricing.md"}
FEEDS = {
    "OpenAI": "https://openai.com/news/rss.xml",
    "Google": "https://blog.google/technology/ai/rss/",
    "GitHub": "https://github.blog/feed/",
    "AWS": "https://aws.amazon.com/blogs/machine-learning/feed/",
    "Anthropic": "https://www.anthropic.com/news",
}
ALLOWED = ("github.com", "github.blog", "openai.com", "openai.smapply.org",
           "chatgpt.com", "google.com", "google.dev", "gemini.google",
           "blog.google", "claude.com", "claude.ai", "anthropic.com", "amazon.com",
           "microsoft.com", "microsoftonline.com", "azure.com", "live.com",
           "aws.com", "aws.amazon.com", "signin.aws", "awsstatic.com")
EXACT_HOSTS = {"blog.cloudflare.com", "www.cloudflare.com", "developers.cloudflare.com",
               "dash.cloudflare.com", "vercel.com", "kiro.dev", "replit.com", "pages.awscloud.com"}
SEARCH = re.compile(r"free (?:access|tier|plan|trial)|(?:free|api|cloud) credits?|"
                    r"\b(?:for (?:students|educators|teachers|nonprofits|startups|open source)"
                    r"|student (?:plan|offer)|grants?|scholarships?|researcher access)\b", re.I)


def plain(source):
    text = re.sub(r"<(script|style|svg|noscript)\b[^>]*>.*?</\1>", " ", source, flags=re.I | re.S)
    return " ".join(html.unescape(re.sub(r"<[^>]*>", " ", text)).split())


def trusted(url):
    try:
        p = urlsplit(url)
        return bool(p.scheme == "https" and not p.username and not p.password
                    and p.port in (None, 443) and p.hostname
                    and (p.hostname in EXACT_HOSTS or
                         any(p.hostname == x or p.hostname.endswith("." + x) for x in ALLOWED)))
    except ValueError:
        return False


class SafeRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not trusted(newurl):
            raise ValueError("Unexpected destination")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url):
    if not trusted(url):
        return "unexpected destination", ""
    for attempt in range(2):
        try:
            # Google serves the interactive page as an app shell. Its official
            # Markdown mirror contains the actual price table without JavaScript.
            request = Request(DOCUMENTS.get(url, url), headers={"User-Agent": "AI-Pass/1.0 (+https://github.com/shmidtqq65/ai-pass)",
                                            "Accept-Language": "en-US,en;q=0.8"})
            with build_opener(SafeRedirect()).open(request, timeout=14) as res:
                if res.headers.get_content_maintype() not in ("text", "application"):
                    return "unexpected content", ""
                raw = res.read(6_000_001)
                if len(raw) > 6_000_000:
                    return "over size limit", ""
                text = raw.decode("utf-8", errors="replace")
                if re.search(r"<title[^>]*>\s*(?:Just a moment|Access Denied|Attention Required|"
                             r"Service Unavailable|Robot Check|Page not found|404\b)", text, re.I):
                    return "access restricted", ""
                if urlsplit(res.url).hostname in ("accounts.google.com", "login.microsoftonline.com",
                                                   "login.live.com", "accounts.cloud.google.com") or \
                        re.search(r"<title[^>]*>\s*Sign in to GitHub", text, re.I):
                    return "sign-in", ""
                return ("ok", text) if text.strip() else ("empty", "")
        except HTTPError as exc:
            if exc.code not in (500, 502, 503, 504) or attempt:
                return str(exc.code), ""
        except (ValueError, UnicodeError):
            return "unexpected destination", ""
        except Exception:
            if attempt:
                return "unavailable", ""
        time.sleep(1)
    return "unavailable", ""


def pack_items(source):
    # The partner list is public. Read each offer block separately, never support links.
    cards = re.split(r'<div class="pack-offer-card\b[^>]*>', source)[1:]
    items = {}
    if len(cards) < 20:
        return None
    for card in cards:
        title = re.search(r'<h3 id="([a-z0-9-]{2,56})"[^>]*>([^<]+)</h3>', card)
        paragraph = re.search(r'<h5[^>]*>\s*Offer\s*</h5>\s*<p[^>]*>(.*?)</p>', card, re.S)
        if not title or not paragraph:
            continue
        slug, name = title[1], plain(title[2])
        offer = plain(paragraph[1])
        tags = plain(card.partition("</ul>")[0].partition("<ul")[2]).lower()
        if (slug in ("microsoft", "github-copilot") or
                not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9 .+-]{1,40}", name) or
                re.search(r"\b(?:expired|discontinued|discount|trial|until \d|ending|limited time|"
                          r"first time|new users|up to|no longer|selected|not available)\b", offer, re.I)):
            continue
        amount = re.fullmatch(r"(?:Enjoy a )?credit of \$([1-9]\d{0,3})(?: USD)? per month for ([1-9]\d?) months\.?", offer, re.I)
        grant = re.match(r"^\$([1-9]\d{0,3}) in (?:[A-Za-z0-9 .+-]{1,40} )?credits?(?:[,.]|$)", offer, re.I)
        if "cloud" in tags and amount:
            terms = name + " offers $" + amount[1] + " per month for " + amount[2] + " months."
            items[slug] = ["credit", name, terms]
        elif ("cloud" in tags or "infrastructure & apis" in tags) and grant:
            items[slug] = ["credit", name, name + " offers $" + grant[1] + " in credits."]
        elif ("machine learning" in tags or "coding agent" in offer.lower()):
            if (re.search(r"\bfree\b", offer, re.I) and re.search(r"while you are a student|as long as you're enrolled", offer, re.I)
                    and re.search(r"\b(?:student|team) plan\b", offer, re.I)):
                items[slug] = ["plan", name, name + " offers free access while you’re enrolled."]
    return items or None


def pack_offer(items, kind):
    selected = [items[k] for k in sorted(items) if items[k][0] == kind]
    names = [name for _, name, _ in selected]
    credit = kind == "credit"
    billing = []
    if credit and "Heroku" in names:
        billing.append("Heroku credits don’t roll over or renew.")
    if credit and "MongoDB" in names:
        billing.append("Apply your Atlas code within 90 days. MongoDB requires a valid credit card or linked PayPal account.")
    if not credit and "Camber" in names:
        billing.append("Camber Student resets monthly and excludes GPU nodes.")
    billing.append("Check each partner’s limits and billing terms before activating.")
    return dict(id="pack-"+kind, logo="github.png", name="GitHub Education · Cloud" if credit else "GitHub Education · AI",
                roles=["student"], type=kind, access="Student verification",
                audience="Students verified by GitHub Education",
                benefit=("Cloud credits" if credit else "Free AI tools") + " · " +
                        (", ".join(names) if len(names) <= 3 else f"{len(names)} partners"),
                catch="Each partner sets its own limits and redemption terms.",
                detail="Apply for the Pack with proof of enrollment. " +
                       " ".join(sentence for _, _, sentence in selected),
                prepare="Open your education benefits, find the partner by name, and follow its redemption link. Confirm availability for your account.",
                billing=" ".join(billing),
                apply=BENEFITS, source=PACK, action="Open education benefits")


def discover(source, body):
    """Only keep canonical article paths for review. No publisher HTML or feed instructions."""
    if "<item" in body:
        records = []
        for record in body.split("<item")[1:101]:
            title = re.search(r"<title[^>]*>(.*?)</title>", record, re.S)
            link = re.search(r"<link[^>]*>(.*?)</link>", record, re.S)
            if link and title:
                records.append((link[1], title[1].replace("<![CDATA[", "").replace("]]>", "")))
    else:
        records = re.findall(r'<a\b[^>]*href="([^"]+)"[^>]*>(.{0,2000}?)</a>', body, re.S)
    leads = set()
    for path, label in records:
        if not SEARCH.search(plain(label)[:240]):
            continue
        try:
            url = urlsplit(urljoin(source, html.unescape(path.strip())))
            if (trusted(url.geturl()) and re.fullmatch(r"/[a-zA-Z0-9_./-]{4,210}", url.path)
                    and ".." not in url.path and url.path != urlsplit(source).path):
                leads.add("https://" + url.hostname + url.path)
        except ValueError:
            continue
    return sorted(leads)[:12]


def check_offer(offer, fetched, previous, day, rules, *, now=None):
    source, apply = offer["source"], offer["apply"]
    terms_status, body = fetched[source]
    link_status = fetched[apply][0]
    state = {"source": terms_status, "application": link_status}
    text = plain(body).lower()
    signals = rules.get(offer["id"], [])
    if terms_status == "ok":
        state["terms"] = ("matched" if signals and all(re.search(group, text) for group in signals)
                          else "review")
    else:
        state["terms"] = "unreadable"
    if link_status in ("404", "410") and terms_status in ("404", "410"):
        first = previous.get("missingSince", day)
        state["missingSince"] = first
        if (date.fromisoformat(day) - date.fromisoformat(first)).days >= 2:
            state["hold"] = "Both pages missing on repeated checks"
    elif previous.get("hold") and state["terms"] != "matched":
        state["hold"] = previous["hold"]
    if offer["id"] == "gemini":
        # The offer name and duration must still agree. Restrict changes to one date.
        deadline = previous.get("deadline", offer.get("deadline"))
        if state["terms"] == "matched":
            dates = re.findall(r"offer expires and must be redeemed by ([a-z]+ \d{1,2}, \d{4})", text)
            if len(dates) == 1:
                try:
                    value = datetime.strptime(dates[0], "%B %d, %Y").date()
                    if (value - date.fromisoformat(day)).days <= 400:
                        deadline = value.isoformat()
                except ValueError:
                    state["terms"] = "review"
        if deadline:
            state["deadline"] = offer["deadline"] = deadline
            caption = date.fromisoformat(deadline).strftime("%B %d, %Y").replace(" 0", " ")
            offer["prepare"] = re.sub(r"Redeem by [A-Za-z]+ \d{1,2}, \d{4}", "Redeem by " + caption, offer["prepare"])
    deadline_day = day
    if now is not None and offer.get("deadlineZone"):
        deadline_day = now.astimezone(ZoneInfo(offer["deadlineZone"])).date().isoformat()
    if offer.get("deadline", "9999-12-31") < deadline_day:
        state["expired"] = True
    if not state.get("hold") and (state["terms"] == "review" or link_status in ("404", "410")):
        offer["catch"] = "Terms may have changed. Check the provider before applying."
    return state


def refresh(catalog, before, fetched, day, rules, *, now=None):
    entries = catalog["offers"]
    state = {"lastRun": day, "programs": {}, "discovery": {}, "leads": []}
    active = []
    for entry in entries:
        key = entry["id"]
        previous = before.get("programs", {}).get(key, {})
        result = check_offer(entry, fetched, previous, day, rules, now=now)
        state["programs"][key] = result
        if "hold" not in result and "expired" not in result:
            active.append(entry)
    if not active:
        raise ValueError("No current programs. Keep the last working site.")
    for name, feed in FEEDS.items():
        code, response = fetched[feed]
        state["discovery"][name] = code
        if code == "ok":
            state["leads"].extend(discover(feed, response))
    state["leads"] = sorted(set(state["leads"]))
    code, response = fetched[PACK]
    items = pack_items(response) if code == "ok" else None
    if items:
        state["packChecked"] = day
        state["discovery"]["Education"] = "ok"
    else:
        items = before.get("pack", {})
        state["discovery"]["Education"] = "review" if code == "ok" else code
        state["packChecked"] = before.get("packChecked")
    state["pack"] = items
    if state["packChecked"] and (date.fromisoformat(day) - date.fromisoformat(state["packChecked"])).days <= 14:
        for kind in ("plan", "credit"):
            if any(item[0] == kind for item in items.values()):
                active.append(pack_offer(items, kind))
    catalog["offers"] = active
    catalog["lastScan"] = day
    return catalog, state


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def main():
    data = ROOT / "data"
    catalog = json.loads((data / "catalog.json").read_text())
    rules = json.loads((data / "signals.json").read_text())
    output = data / "checks.json"
    previous = json.loads(output.read_text()) if output.exists() else {}
    urls = {PACK, *FEEDS.values(), *(o[k] for o in catalog["offers"] for k in ("source", "apply"))}
    with ThreadPoolExecutor(max_workers=5) as executor:
        fetched = dict(zip(urls, executor.map(fetch, urls)))
    if sum(code == "ok" for code, _ in fetched.values()) < len(urls) // 4:
        sys.exit("Too few sources reachable. Keeping the last successful release.")
    now = datetime.now(ZoneInfo("America/New_York"))
    day = now.date().isoformat()
    result, state = refresh(catalog, previous, fetched, day, rules, now=now)
    save(output, state)
    body = json.dumps(result, ensure_ascii=False, indent=2).replace("<", "\\u003c")
    (ROOT / "offers.js").write_text("// Generated from data/catalog.json and the daily checks.\nconst catalog = " +
                                   body + "\n\nif (typeof module !== 'undefined') module.exports = catalog\n")
    print(day, len(result["offers"]), "listings,", len(state["pack"]), "partner offers,", len(state["leads"]), "links to review")
    for key, entry in state["programs"].items():
        print(key, entry["source"], entry["application"], entry["terms"], entry.get("hold", ""))
    print("Sources:", state["discovery"])


if __name__ == "__main__":
    main()
