from unittest import TestCase
from datetime import datetime
from scripts.refresh import (ROOT, check_offer, pack_items, pack_offer, discover, refresh,
                             trusted, FEEDS, PACK, plain)
import copy
import json

base = json.loads((ROOT / "data/catalog.json").read_text())
rules = json.loads((ROOT / "data/signals.json").read_text())
day = "2026-12-22"


def program(key):
    return copy.deepcopy(next(o for o in base["offers"] if o["id"] == key))


def card(name="Example", offer="Enjoy a credit of $13 USD per month for 24 months.", tags="Cloud"):
    return ('<div class="pack-offer-card border"><h3 id="example" class="sr-only">' + name +
            '</h3><h5>Offer</h5><p>' + offer + '</p><ul><li>' + tags + '</li></ul></div>') * 22


def scan(offer, code, body="", previous=None, at=day):
    replies = {offer["apply"]: (code, body), offer["source"]: (code, body)}
    return check_offer(offer, replies, previous or {}, at, rules)


class DailyChecks(TestCase):
    def test_baseline(self):
        self.assertEqual(set(rules), {entry["id"] for entry in base["offers"]})
        for row in base["offers"]:
            self.assertTrue(trusted(row["apply"]) and trusted(row["source"]))
            if "info" in row:
                self.assertTrue(trusted(row["info"]))

    def test_new_provider_links_require_exact_hosts(self):
        for host in ("blog.cloudflare.com", "www.cloudflare.com", "dash.cloudflare.com",
                     "developers.cloudflare.com", "vercel.com", "kiro.dev", "replit.com", "pages.awscloud.com"):
            self.assertTrue(trusted("https://" + host + "/"))
            self.assertFalse(trusted("https://other." + host + "/"))
            self.assertFalse(trusted("https://" + host + ".example.org/"))
        for host in ("user.vercel.app", "project.pages.dev", "user.workers.dev", "other.cloudflare.com",
                     "project.replit.app", "user.replit.dev", "other.awscloud.com", "app.kiro.dev"):
            self.assertFalse(trusted("https://" + host + "/"))

    def test_reject_unsafe_destinations_and_injected_text(self):
        for link in ("file:///etc/hosts", "http://github.com", "https://github.com.evil.example",
                     "https://github.com@evil.example", "https://127.0.0.1", "https://github.com:123"):
            self.assertFalse(trusted(link))
        self.assertIsNone(pack_items(card("<b>test</b>")))
        self.assertIsNone(pack_items(card("Text [link](https://bad.example)")))
        self.assertEqual(plain("<script>secret</script>Test"), "Test")

    def test_pack_imports_new_names_and_changes_only_qualified_amounts(self):
        self.assertIn("$13", pack_items(card())["example"][2])
        self.assertIn("$32", pack_items(card("Data Store", "$32 in Data Store Credits."))["example"][2])
        self.assertIsNone(pack_items(card("Fake", "Up to $99 in credits.")))
        self.assertIsNone(pack_items(card("Unrelated", "$20 in credits.", "Payments")))
        self.assertIsNone(pack_items("<html>sign in</html>"))
        ai = card("Example", "Free student plan while you are a student.", "Machine Learning & AI")
        self.assertEqual(pack_items(ai)["example"][0], "plan")

    def test_blocked_or_failed_pages_never_count_as_closures(self):
        for code in ("403", "429", "500", "unavailable", "sign-in"):
            result = scan(program("claude"), code)
            self.assertNotIn("hold", result)
            self.assertEqual(result["terms"], "unreadable")

    def test_partner_notes_only_appear_with_the_matching_active_offer(self):
        items = {"mongodb": ["credit", "MongoDB", "MongoDB offers $50 in credits."],
                 "cambercloud": ["plan", "Camber", "Student plan."]}
        credit = pack_offer(items, "credit")["billing"]
        self.assertIn("90 days", credit)
        self.assertNotIn("Heroku", credit)
        self.assertNotIn("Camber", credit)
        self.assertNotIn("MongoDB", pack_offer(items, "plan")["billing"])

    def test_both_links_must_be_missing_over_multiple_days(self):
        first = scan(program("chatgpt"), "404")
        again = scan(program("chatgpt"), "410", previous=first)
        self.assertNotIn("hold", again)
        gone = scan(program("chatgpt"), "404", previous=again, at="2026-12-24")
        self.assertIn("hold", gone)
        restored = scan(program("chatgpt"), "ok", "Maintainers. Six months of ChatGPT Pro with Codex.", gone)
        self.assertEqual(restored["terms"], "matched")
        self.assertNotIn("hold", restored)

    def test_terms_changed_preserve_facts_and_flag(self):
        offer = program("chatgpt")
        result = scan(offer, "ok", "Maintainers. 3 months of ChatGPT Pro with Codex.")
        self.assertEqual(result["terms"], "review")
        self.assertIn("Terms may have changed", offer["catch"])

    def test_deadline_extension_requires_matching_terms(self):
        offer = program("gemini")
        clause = "Offer expires and must be redeemed by January 12, 2027."
        mismatch = scan(offer, "ok", clause)
        self.assertEqual(mismatch["deadline"], "2026-12-31")
        self.assertTrue(scan(offer, "ok", clause, at="2027-01-01")["expired"])
        terms = "Student 12 month period. 18 years. Payment. Subscription price. " + clause
        extended = scan(offer, "ok", terms, at="2027-01-01")
        self.assertNotIn("expired", extended)
        self.assertIn("January 12, 2027", offer["prepare"])
        self.assertEqual(scan(program("gemini"), "503", previous=extended)["deadline"], "2027-01-12")

    def test_unknown_headlines_go_only_to_review(self):
        url = "https://openai.com/news/grants"
        post = "<item><title><![CDATA[API credits for students]]></title><link>" + url + "</link></item>"
        self.assertEqual(discover(FEEDS["OpenAI"], post), [url])
        self.assertEqual(discover(FEEDS["OpenAI"], post.replace("openai.com", "bad.example")), [])

    def test_local_promotion_deadline_is_not_cut_short_by_the_eastern_scan(self):
        offer = {"id": "test-promo", "source": "https://replit.com/", "apply": "https://replit.com/",
                 "deadline": "2026-12-31", "deadlineZone": "America/Los_Angeles"}
        date = "2027-01-01"
        pages = {offer["source"]: ("ok", "No credit card required")}

        def result(time):
            instant = datetime.fromisoformat(date + time)
            return check_offer(offer.copy(), pages, {}, date, rules, now=instant)

        self.assertNotIn("expired", result("T07:59:59+00:00"))
        self.assertTrue(result("T08:00:00+00:00")["expired"])

    def test_vercel_program_still_requires_monthly_credit_and_free_models(self):
        offer = program("vercel-gateway")
        text = ("Free Tier eligible models. $5/month. First AI Gateway request. "
                "After a purchase the monthly free credit no longer applies.")
        self.assertEqual(scan(offer, "ok", text)["terms"], "matched")
        for change in (text.replace("$5", "$3"), text.replace("Free Tier eligible models", "Free tier")):
            self.assertEqual(scan(offer, "ok", change)["terms"], "review")

    def test_pack_failure_and_expiration(self):
        replies = dict.fromkeys([PACK, *FEEDS.values()], ("503", ""))
        for o in base["offers"]:
            replies[o["source"]] = replies[o["apply"]] = ("unavailable", "")
        replies[PACK] = ("ok", card())
        one, state = refresh(copy.deepcopy(base), {}, replies, day, rules)
        self.assertIn("pack-credit", [o["id"] for o in one["offers"]])
        replies[PACK] = ("503", "")
        fallback, _ = refresh(copy.deepcopy(base), state, replies, "2027-01-01", rules)
        self.assertIn("pack-credit", [o["id"] for o in fallback["offers"]])
        self.assertNotIn("gemini", [o["id"] for o in fallback["offers"]])
        stale, _ = refresh(copy.deepcopy(base), state, replies, "2027-01-20", rules)
        self.assertNotIn("pack-credit", [o["id"] for o in stale["offers"]])
