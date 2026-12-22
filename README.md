# AI Pass

Find US offers for AI subscriptions, developer tools and cloud credits. See who can apply, what renews, and what the credits actually pay for.

**[Open AI Pass](https://shmidtqq65.github.io/ai-pass/)** · [Text directory](DIRECTORY.md) · [Report a change](https://github.com/shmidtqq65/ai-pass/issues/new)

![AI Pass with the profile filters and program list](preview.png)

## Start with your profile

[Student](https://shmidtqq65.github.io/ai-pass/?for=student) · [Open source](https://shmidtqq65.github.io/ai-pass/?for=oss) · [Educator](https://shmidtqq65.github.io/ai-pass/?for=teacher) · [Startup founder](https://shmidtqq65.github.io/ai-pass/?for=founder) · [Researcher](https://shmidtqq65.github.io/ai-pass/?for=researcher) · [No affiliation](https://shmidtqq65.github.io/ai-pass/?for=general)

Select multiple profiles to see offers matching any of them. Add No affiliation for general programs. Open a row to read the requirements, then follow the provider’s link. Every provider makes its own decisions. Some offers require a payment method, verification or a paid billing account. Credit caps are maximums.

For example, the [Google Cloud trial](https://shmidtqq65.github.io/ai-pass/#cloud-trial) has exclusions that matter if you’re building with Gemini. Compare it with the [Gemini API free tier](https://shmidtqq65.github.io/ai-pass/#gemini-api) before you start a project.

## Save or share a shortlist

- Use the bookmark beside an offer. Open Saved to download your current list as a text file.
- Copy link shares your selected profiles and benefit type. Copy program link shares one offer.
- AI Pass stores bookmarks in your browser when possible. It has no application backend, tracker, affiliate links or accounts. GitHub Pages and the services you visit have their own privacy policies.

## Run locally

Download the [source ZIP](https://github.com/shmidtqq65/ai-pass/archive/refs/heads/main.zip), extract it and open `index.html`. Keep the assets folder and scripts beside it. There are no packages or API keys to install.

## Check or update an offer

The date above the headline is the last manual review. Expired offers with a known deadline are removed from the interactive list. The Markdown directory is a dated snapshot.

1. Check the US terms and the official enrollment route. Note the requirements, billing conditions and any fixed end date.
2. Update `offers.js`. Change the catalog review date only after rechecking the entire list.
3. With Node.js 20 or newer, run `node directory.cjs` and `node --test tests/catalog.test.cjs`.
4. Check the mobile and desktop views. Include a primary source with any change. Never include your application details, billing information or account credentials in a public issue.

Built by [@shmidtqq](https://x.com/shmidtqq). An independent directory. [Provider marks and credits](assets/CREDITS.md).
