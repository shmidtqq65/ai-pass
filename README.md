# AI Pass

Find US offers for AI subscriptions, developer tools and cloud credits. See who can apply, what renews, and what the credits actually pay for.

**[Open AI Pass](https://shmidtqq65.github.io/ai-pass/)** · [Text directory](DIRECTORY.md) · [Report a change](https://github.com/shmidtqq65/ai-pass/issues/new)

![AI Pass with the profile filters and program list](preview.png)

## Start with your profile

[Student](https://shmidtqq65.github.io/ai-pass/?for=student) · [Open source](https://shmidtqq65.github.io/ai-pass/?for=oss) · [Educator](https://shmidtqq65.github.io/ai-pass/?for=teacher) · [Startup founder](https://shmidtqq65.github.io/ai-pass/?for=founder) · [Researcher](https://shmidtqq65.github.io/ai-pass/?for=researcher) · [Military transition](https://shmidtqq65.github.io/ai-pass/?for=military) · [No affiliation](https://shmidtqq65.github.io/ai-pass/?for=general)

Select multiple profiles to see offers matching any of them. Add No affiliation for general programs. Open a row to read the requirements, then follow the provider’s link. Every provider makes its own decisions. Some offers require a payment method, verification or a paid billing account. Credit caps are maximums.

For example, the [Google Cloud trial](https://shmidtqq65.github.io/ai-pass/cloud-trial/) has exclusions that matter if you’re building with Gemini. Compare it with the [Gemini API free tier](https://shmidtqq65.github.io/ai-pass/gemini-api/) before you start a project.

## Save or share a shortlist

- Use the bookmark beside an offer. Open Saved to download your current list as a text file.
- Copy link shares your selected profiles and benefit type. Copy program link opens a specific offer, like [Claude Ultra](https://shmidtqq65.github.io/ai-pass/claude/), [ChatGPT Pro](https://shmidtqq65.github.io/ai-pass/chatgpt/) or [Google AI Pro](https://shmidtqq65.github.io/ai-pass/gemini/).
- AI Pass stores bookmarks in your browser when possible. It has no application backend, tracker, affiliate links or accounts. GitHub Pages and the services you visit have their own privacy policies.

## Run locally

Download the [source ZIP](https://github.com/shmidtqq65/ai-pass/archive/refs/heads/main.zip), extract it and open `index.html`. Keep the assets folder and scripts beside it. There are no packages or API keys to install.

## How updates work

[Daily checks](https://github.com/shmidtqq65/ai-pass/actions/workflows/daily.yml) run at 06:17 UTC, after pushes to main and on manual runs. The site shows the last scan date. About shows the last full review of the curated list. The [check report](data/checks.json) identifies blocked requests, sign-in pages and possible changes.

- The scanner checks each curated provider page, selected terms and the signup link. It can miss changes. A sign-in page does not confirm eligibility.
- Each build generates a directory and link preview for each program from its ID. Keep the ID stable when changing an offer so shared links continue to work.
- Clear, supported offers from the [GitHub Student Developer Pack](https://education.github.com/pack) are grouped by benefit. They update from the partner list. After a failed fetch, cached partner data lasts up to 14 days.
- The scanner reads five official news sources for additional leads. A headline alone goes to the review list. New terms and enrollment links outside the supported formats require source review.
- Dated offers disappear after the listed deadline in the provider’s specified time zone, or New York time by default. The US Google student deadline can change when the other required terms still match. If both provider links return 404 or 410 across checks at least two days apart, the listing is held for review. A failed scan or build leaves the last deployment online.

## Contribute a change

1. Check the official US terms and enrollment path. Record eligibility, billing, limits and any deadline. Never post account or billing details in a public issue.
2. Update [the curated list](data/catalog.json) and [expected terms](data/signals.json). Change the full review date only after rechecking the whole curated list. Include official sources and the provider’s original brand asset. Review new provider domains in both the fetcher and the tests.
3. Use Python 3.11+ and Node.js 20+. Run `python3 -B -m unittest discover -s tests`, `python3 -B scripts/refresh.py`, `node directory.cjs` and `node --test tests/*.test.cjs`. The scan needs internet access. Generated files include `offers.js`, `DIRECTORY.md` and `data/checks.json`.
4. Check the mobile and desktop views. The deployment workflow publishes the tested site files only.

Built by [@shmidtqq](https://x.com/shmidtqq). An independent directory. [Provider marks and credits](assets/CREDITS.md).
