// Generated from data/catalog.json and the daily checks.
const catalog = {
  "checked": "2026-12-24",
  "profiles": {
    "student": "Student",
    "oss": "Open source",
    "teacher": "Educator",
    "founder": "Startup founder",
    "researcher": "Researcher",
    "military": "Military transition",
    "general": "No affiliation"
  },
  "offers": [
    {
      "id": "claude",
      "logo": "claude.svg",
      "name": "Claude Ultra",
      "type": "plan",
      "roles": [
        "oss"
      ],
      "benefit": "6 months free",
      "access": "Application",
      "audience": "Open-source contributors and maintainers",
      "catch": "A prior paid plan resumes unless you cancel.",
      "detail": "You can apply without a popular repo of your own. One route is 100 merged pull requests in repositories you don’t own over the past 12 months. A project you maintain can also qualify through 20 distinct outside contributors with merged pull requests over that period.",
      "prepare": "Other paths include a package with 500 dependent repos, 100 dependent packages or 200,000 monthly downloads, a recognized core role or a repo with an OpenSSF criticality score of at least 0.4. Link to evidence. Anthropic also considers exceptions.",
      "billing": "After six months, a previous subscription resumes at its earlier price unless canceled. Otherwise you return to Free.",
      "apply": "https://claude.com/contact-sales/claude-for-oss",
      "source": "https://claude.com/contact-sales/claude-for-oss",
      "action": "Apply with Anthropic"
    },
    {
      "id": "chatgpt",
      "logo": "openai.png",
      "name": "ChatGPT Pro with Codex",
      "type": "plan",
      "roles": [
        "oss"
      ],
      "benefit": "6 months free",
      "access": "Application",
      "audience": "Maintainers of active open-source projects",
      "catch": "Selected maintainers only. Project impact matters.",
      "detail": "OpenAI looks for widely used or important projects and ongoing maintenance. Some accepted maintainers also receive API credits for project work.",
      "prepare": "Have your project URL, your role, examples of reviews or releases, and a short explanation of who depends on the project ready.",
      "billing": "OpenAI advertises six months of Pro. Benefits and timing can vary. Check your award for the redemption deadline, included services and what happens to your current plan.",
      "apply": "https://openai.com/form/codex-for-oss/",
      "source": "https://developers.openai.com/community/codex-for-oss",
      "action": "Apply with OpenAI",
      "info": "https://developers.openai.com/codex/codex-for-oss-terms"
    },
    {
      "id": "gemini",
      "logo": "gemini.svg",
      "name": "Google AI Pro",
      "type": "plan",
      "roles": [
        "student"
      ],
      "benefit": "12 months free",
      "access": "Student verification",
      "audience": "US college students age 18 or older",
      "deadline": "2026-12-31",
      "catch": "Payment method required. Renews at the monthly price.",
      "detail": "Use a personal Google Account and verify current enrollment with SheerID. Google excludes family group members, supervised accounts and some third-party or bundled plans.",
      "prepare": "Start with your personal account at Google One. Confirm the US 12-month trial and the renewal price before checkout. Redeem by December 31, 2026.",
      "billing": "Google requires a qualifying payment method. At the end of the offer you generally pay the standard monthly price unless you cancel.",
      "apply": "https://one.google.com/ai-student",
      "source": "https://one.google.com/offer/studentoffer8?hl=en-US",
      "info": "https://blog.google/innovation-and-ai/products/gemini-app/student-offer-google-ai/",
      "action": "Verify with Google"
    },
    {
      "id": "copilot-pro",
      "logo": "github.png",
      "name": "GitHub Copilot Pro",
      "type": "plan",
      "roles": [
        "oss",
        "teacher"
      ],
      "benefit": "Free while eligible",
      "access": "Account check",
      "audience": "Verified teachers and qualifying maintainers",
      "catch": "GitHub checks your eligibility each month.",
      "detail": "Use a verified teacher account on GitHub Education or an account maintaining a popular open-source repository. GitHub determines which repositories qualify.",
      "prepare": "Sign in with the account that has your teacher status or maintainer role. Look for an explicit free Pro offer before continuing.",
      "billing": "If you see only a paid checkout or trial, leave it and check your benefits. The free Pro benefit depends on continuing eligibility.",
      "apply": "https://github.com/settings/copilot",
      "source": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers",
      "action": "Check Copilot access"
    },
    {
      "id": "cloudflare-oss",
      "logo": "cloudflare.png",
      "name": "Cloudflare Project Alexandria",
      "type": "credit",
      "roles": [
        "oss"
      ],
      "benefit": "Annual infrastructure credits",
      "access": "Sponsorship request",
      "audience": "Maintainers of nonprofit open-source projects",
      "catch": "The award depends on the project’s needs.",
      "detail": "Your project must operate on a nonprofit basis, use a recognized open-source license and fit Cloudflare’s program goals. Support may include extra Workers or Pages requests, R2 storage or a plan upgrade.",
      "prepare": "Have your project website, repository and Cloudflare account ID ready. Explain what you provide to developers and which resources your project needs.",
      "billing": "Cloudflare offers recurring annual support with no fixed public dollar amount. Confirm the covered services, usage caps and charges beyond the grant before enabling paid features.",
      "apply": "https://www.cloudflare.com/lp/project-alexandria/",
      "source": "https://blog.cloudflare.com/expanding-our-support-for-oss-projects-with-project-alexandria/",
      "action": "Open the sponsorship form"
    },
    {
      "id": "teachers",
      "logo": "openai.png",
      "name": "ChatGPT for Teachers",
      "type": "plan",
      "roles": [
        "teacher"
      ],
      "benefit": "Free through June 2028",
      "access": "School verification",
      "audience": "US K-12 teachers, staff and school leaders",
      "catch": "Requires an accredited school or district.",
      "detail": "Employees of accredited US K-12 schools and districts can verify their role. University enrollment alone does not qualify.",
      "prepare": "Sign in with your school email. Your district may already manage a workspace. Check for an invitation or a join option before creating a new one.",
      "billing": "The verified educator workspace is free through June 2028. OpenAI may change pricing after that period.",
      "apply": "https://chatgpt.com/k12-verification",
      "source": "https://help.openai.com/en/articles/12844995-chatgpt-for-teachers",
      "action": "Verify your school"
    },
    {
      "id": "chatgpt-military",
      "logo": "openai.png",
      "name": "ChatGPT Plus for US Service Members and Veterans",
      "type": "plan",
      "roles": [
        "military"
      ],
      "benefit": "12 months free",
      "access": "ID.me verification",
      "audience": "US service members leaving active duty and recent veterans",
      "catch": "Renews at the standard monthly price unless canceled.",
      "detail": "You can apply if you’ll leave US active duty in the next 12 months or left in the past 12 months, including retirement. Each person can claim once on a personal ChatGPT account. Enterprise workspace members can’t redeem it.",
      "prepare": "Sign in to the account you want to keep. Select Verify with ID.me, confirm your service end date and choose Claim offer. Check for the free year before completing checkout.",
      "billing": "Keep an eligible web Plus subscription active when applying. If you pay through an app store, wait for that subscription to end. Cancel before the first paid renewal to avoid a charge. Canceling early can end the benefit immediately.",
      "apply": "https://chatgpt.com/veterans-claim",
      "source": "https://help.openai.com/en/articles/12803158-chatgpt-plus-for-service-members-veterans-retirees-terms-of-service",
      "action": "Verify with OpenAI"
    },
    {
      "id": "copilot-student",
      "logo": "github.png",
      "name": "GitHub Copilot Student",
      "type": "plan",
      "roles": [
        "student"
      ],
      "benefit": "Free while verified",
      "access": "Student verification",
      "audience": "Students approved by GitHub Education",
      "catch": "Activation can take several days after approval.",
      "detail": "Apply using a GitHub personal account and evidence of current enrollment. Once verified, choose the Copilot benefit under your education settings.",
      "prepare": "Use your school email or the enrollment documentation GitHub requests. Wait for the student plan to appear before activating it.",
      "billing": "GitHub checks your eligibility monthly. If you see only paid options, wait a few days and try again before contacting GitHub Support.",
      "apply": "https://github.com/settings/education/benefits",
      "source": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students",
      "action": "Open education benefits"
    },
    {
      "id": "kiro-students",
      "logo": "kiro.svg",
      "name": "Kiro for Students",
      "type": "plan",
      "roles": [
        "student"
      ],
      "benefit": "1,000 credits a month for a year",
      "access": "Student verification",
      "audience": "Students 18 or older at participating universities",
      "catch": "No card needed. A paid upgrade ends the student benefit.",
      "detail": "Check the school list before signing up. You must be enrolled at a participating university. The program terms specify a university email, so use that address for your individual Kiro account.",
      "prepare": "Choose Sign up and verify. In Settings, open Students and select your school. Complete SheerID verification with your school email, name and date of birth. You may need proof of enrollment.",
      "billing": "Unused credits expire each month. You can’t buy add-ons or rejoin after upgrading. After 12 months, your account returns to Kiro Free without a charge.",
      "apply": "https://kiro.dev/students/",
      "source": "https://kiro.dev/students/",
      "info": "https://kiro.dev/students/terms/",
      "action": "Check schools and sign up"
    },
    {
      "id": "codex-student",
      "logo": "openai.png",
      "name": "Codex for Students",
      "type": "credit",
      "roles": [
        "student"
      ],
      "benefit": "$100 in Codex credits",
      "access": "Student verification",
      "audience": "University students living and studying in the US or Canada",
      "catch": "One grant per student. ChatGPT Free qualifies.",
      "detail": "You must be enrolled at a degree-granting university in the US or Canada and live in either country when you claim. The credits extend Codex usage beyond your ChatGPT plan’s limits.",
      "prepare": "Sign in to the personal ChatGPT account you want to use. Verify your university email through SheerID. It can differ from your sign-in email. Check for 2,500 credits in your personal workspace.",
      "billing": "No purchase is required. The US grant expires 12 months after issue. It covers Codex usage on that account. API billing is separate.",
      "apply": "https://chatgpt.com/codex/offers/students",
      "source": "https://help.openai.com/en/articles/20001147-codex-credits-for-students-terms-of-service",
      "info": "https://developers.openai.com/community/students",
      "action": "Verify student status"
    },
    {
      "id": "azure-student",
      "logo": "microsoft.ico",
      "name": "Azure for Students",
      "type": "credit",
      "roles": [
        "student"
      ],
      "benefit": "$100 in credits",
      "access": "Student verification",
      "audience": "Full-time college students age 18 or older",
      "catch": "Use within 12 months. No credit card needed.",
      "detail": "You need full-time enrollment at an accredited two- or four-year college that awards degrees. An online course on its own does not count.",
      "prepare": "Use your school email to verify. One Azure for Students subscription is allowed per eligible customer. Check which services accept the credit.",
      "billing": "No card is required. You can renew annually while eligible. If you use up the credit, Azure disables the subscription. Continuing on pay-as-you-go requires an upgrade.",
      "apply": "https://go.microsoft.com/fwlink/?linkid=2062405&clcid=0x409",
      "source": "https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/",
      "info": "https://azure.microsoft.com/en-us/free/students/",
      "action": "Start with Microsoft"
    },
    {
      "id": "cloud-teaching",
      "logo": "google-cloud.svg",
      "name": "Google Cloud Teaching Credits",
      "type": "credit",
      "roles": [
        "teacher",
        "student"
      ],
      "benefit": "Up to $100 for faculty, $50 per student",
      "access": "Faculty application",
      "audience": "Instructors and students in eligible US college courses",
      "catch": "Only the instructor applies. No credit card needed.",
      "detail": "The course must be at a regionally accredited, nonprofit US college or university that grants degrees. The instructor can request up to $100 for one faculty member and up to $50 each for enrolled students and other teaching staff.",
      "prepare": "Faculty should include the course dates, a teaching link and a short description of the project. Students use the instructor’s link to verify their school email, then redeem the emailed coupon.",
      "billing": "Redeem within 16 weeks of the course start. Check the coupon for the end date, up to a year from the course start. Running virtual machines stop when credits run out. Back up your work before then.",
      "apply": "https://edu.google.com/programs/credits/teaching/",
      "source": "https://support.google.com/google-cloud-higher-ed/answer/10322773?hl=en",
      "info": "https://support.google.com/google-cloud-higher-ed/answer/10723190?hl=en",
      "action": "Open the faculty application"
    },
    {
      "id": "research",
      "logo": "openai.png",
      "name": "OpenAI Researcher Access",
      "type": "credit",
      "roles": [
        "researcher"
      ],
      "benefit": "Up to $1,000 in API credits",
      "access": "Application",
      "audience": "Researchers studying responsible AI and its impact",
      "catch": "Applications are reviewed quarterly.",
      "detail": "You need an active affiliation with an academic or research institution. Nonprofits can apply for research projects. Operational support is excluded. Describe how you’ll study AI deployment, risks or societal effects.",
      "prepare": "Prepare a proposal, your institutional details and how you’ll use the API. OpenAI uses SurveyMonkey Apply. Reviews take place in March, June, September and December.",
      "billing": "US credits expire after 12 months and can’t be renewed or transferred. Check the API organization and grant date before you start. Earlier usage and ChatGPT subscriptions aren’t covered.",
      "apply": "https://openai.smapply.org/prog/openai_researcher_access_program/",
      "source": "https://help.openai.com/en/articles/10139500-researcher-access-program-faq",
      "info": "https://openai.com/form/researcher-access-program/",
      "action": "Open the application"
    },
    {
      "id": "cloud-research",
      "logo": "google-cloud.svg",
      "name": "Google Cloud Research Credits",
      "type": "credit",
      "roles": [
        "researcher",
        "student"
      ],
      "benefit": "Up to $5,000 for research",
      "access": "Proposal review",
      "audience": "Faculty, postdocs, PhD students and eligible nonprofit labs",
      "catch": "PhD student awards are capped at $1,000.",
      "detail": "Apply for a noncommercial research project at an eligible accredited academic institution or nonprofit research institution. US applicants qualify for consideration. A master’s program alone doesn’t qualify.",
      "prepare": "Include a research proposal, a cost estimate and your Cloud Billing account ID. Activate an award within 60 days of the proposed start date. Wait for the credit to appear before running jobs.",
      "billing": "Billing information is required. Awards last up to 365 days or until used up. Check your award for the exact expiration date. Your billing account can incur charges outside the grant.",
      "apply": "https://edu.google.com/programs/credits/research/",
      "source": "https://support.google.com/google-cloud-higher-ed/answer/10723679?hl=en",
      "info": "https://support.google.com/google-cloud-higher-ed/answer/11448439?hl=en",
      "action": "Open the research application"
    },
    {
      "id": "aws-research",
      "logo": "aws.png",
      "name": "AWS Cloud Credit for Research",
      "type": "credit",
      "roles": [
        "researcher",
        "student"
      ],
      "benefit": "Up to $5,000 for graduate students",
      "access": "Proposal review",
      "audience": "Graduate students, full-time faculty and research staff",
      "catch": "Requires an AWS Paid Plan. Faculty and staff have no set award cap.",
      "detail": "You must be a graduate or postgraduate student, full-time faculty member or full-time researcher at an accredited research institution. AWS reviews requests year-round and may award less than you request.",
      "prepare": "Use your institutional email and AWS account number. Describe the project, AWS services, timeline, milestones and how you’ll share results. Allow 30 to 60 days for review.",
      "billing": "The award expires one year after AWS adds it to your account or when you spend it, whichever comes first. AWS requires a valid card to redeem promotional codes. You pay for upfront fees, ineligible services and usage beyond the award.",
      "apply": "https://pages.awscloud.com/aws-cloud-credit-for-research.html",
      "source": "https://pages.awscloud.com/aws-cloud-credit-for-research.html",
      "info": "https://aws.amazon.com/government-education/research-and-technical-computing/cloud-credit-for-research/faqs/",
      "action": "Open the AWS research application"
    },
    {
      "id": "copilot",
      "logo": "github.png",
      "name": "GitHub Copilot Free",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "2,000 completions a month",
      "access": "Free tier",
      "audience": "Individual developers with a GitHub account",
      "catch": "Limited usage. No credit card needed.",
      "detail": "Start with an individual account. The monthly completion allowance is for coding suggestions. Other features have their own limits.",
      "prepare": "Sign in to GitHub and select Copilot Free. Check for an education or maintainer benefit if you have one.",
      "billing": "No credit card is required for Free. Check which plan you selected before accepting any paid upgrade.",
      "apply": "https://github.com/github-copilot/free_signup",
      "source": "https://github.com/features/copilot/plans",
      "action": "Get Copilot Free"
    },
    {
      "id": "kiro-free",
      "logo": "kiro.svg",
      "name": "Kiro Free",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "50 credits a month",
      "access": "Free tier",
      "audience": "Individual developers using Kiro for coding",
      "catch": "Credits reset monthly. Complex tasks can use more than one.",
      "detail": "Kiro Free includes a limited selection of AI models for coding. A credit measures work, so 50 credits won’t necessarily cover 50 prompts. Enterprise and AWS GovCloud accounts don’t qualify.",
      "prepare": "Install the IDE or CLI. Sign in with an individual Google, GitHub or AWS Builder ID account and stay on Free.",
      "billing": "Free costs $0 with no scheduled end date. Unused credits don’t carry over. Upgrading to a paid subscription requires a valid credit card.",
      "apply": "https://kiro.dev/downloads/",
      "source": "https://kiro.dev/pricing/",
      "info": "https://kiro.dev/docs/getting-started/authentication/",
      "action": "Get Kiro"
    },
    {
      "id": "gemini-api",
      "logo": "gemini.svg",
      "name": "Gemini API",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "Free API tier",
      "access": "Usage limits",
      "audience": "Developers age 18 or older using Google AI Studio",
      "catch": "Only selected models. Free usage has data terms.",
      "detail": "Start with a personal Google account and a free project. Some projects require verification. Model availability and quotas can change.",
      "prepare": "Select a free model and check the project’s billing tier. Google can use free-tier content to improve its products. Keep personal, confidential and sensitive data out of test prompts.",
      "billing": "Free quotas vary by model. Linking a billing account and upgrading changes how usage is billed.",
      "apply": "https://aistudio.google.com/api-keys",
      "source": "https://ai.google.dev/gemini-api/docs/pricing",
      "info": "https://ai.google.dev/gemini-api/docs/billing",
      "action": "Open AI Studio"
    },
    {
      "id": "cloud-starter",
      "logo": "google-cloud.svg",
      "name": "Google Cloud Starter Tier",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "Publish up to 10 web apps",
      "access": "Account check",
      "audience": "Individual developers publishing from Google AI Studio",
      "catch": "No card needed. One shared project per eligible account.",
      "detail": "Use an active personal Google Account with no current or previous paid Cloud Billing account. Workspace accounts are excluded. Google checks activity and location. AI Studio requires you to be at least 18.",
      "prepare": "Open an app in Build mode and select Publish. If offered, choose Continue with free URL and then Publish your app. Anyone with the URL can open it. Remove private data first.",
      "billing": "There’s no fixed trial end or automatic paid upgrade. Quotas are shared across your apps. At a limit, usage pauses until it resets or you upgrade. A custom domain requires a paid project.",
      "apply": "https://aistudio.google.com/apps",
      "source": "https://aistudio.google.com/docs/aistudio-deploying.md",
      "info": "https://docs.cloud.google.com/docs/starter-tier",
      "action": "Open Google AI Studio"
    },
    {
      "id": "workers-ai",
      "logo": "cloudflare.png",
      "name": "Cloudflare Workers AI",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "10,000 Neurons a day",
      "access": "Free tier",
      "audience": "Developers testing AI models through an API",
      "catch": "The daily quota resets at midnight UTC.",
      "detail": "Workers Free includes a daily allowance for eligible models. Neurons measure compute, so the number of requests you can run depends on the model and the size of each request.",
      "prepare": "Open Workers AI in the Cloudflare dashboard and select Use REST API. Choose a free model, run a small test and check the dashboard for the Neurons it used.",
      "billing": "You can start without a card. Free requests stop at the daily limit. Some models require a paid plan or prepaid credits. On Workers Paid, extra usage costs $0.011 per 1,000 Neurons.",
      "apply": "https://dash.cloudflare.com/?to=/:account/ai/workers-ai",
      "source": "https://developers.cloudflare.com/workers-ai/platform/pricing/",
      "info": "https://developers.cloudflare.com/workers-ai/get-started/rest-api/",
      "action": "Open Workers AI"
    },
    {
      "id": "vercel-gateway",
      "logo": "vercel.png",
      "name": "Vercel AI Gateway",
      "type": "credit",
      "roles": [
        "general"
      ],
      "benefit": "$5 in credits per month",
      "access": "Free tier",
      "audience": "Developers trying models through a Vercel team account",
      "catch": "Requires a payment method. Buying credits ends the free tier.",
      "detail": "The monthly allowance starts with your team’s first AI Gateway request. Only selected models qualify, with lower request limits. You can try it locally without deploying an app to Vercel.",
      "prepare": "Select Get API key on the AI Gateway page. Add a valid payment method and choose a model marked Free Tier before your first request. The example model in the setup guide may require purchased credits.",
      "billing": "The allowance is per team. Purchasing AI Gateway credits switches the team to paid usage and ends the monthly free credit. Check your team’s billing settings before buying more.",
      "apply": "https://vercel.com/ai-gateway",
      "source": "https://vercel.com/docs/ai-gateway/pricing",
      "info": "https://vercel.com/docs/ai-gateway/getting-started",
      "action": "Open AI Gateway"
    },
    {
      "id": "aws-free",
      "logo": "aws.png",
      "name": "AWS Free Plan",
      "type": "credit",
      "roles": [
        "general"
      ],
      "benefit": "Up to $200 in credits",
      "access": "New customers",
      "audience": "New AWS customers building a first project",
      "catch": "$100 at signup. Earn the rest through activities.",
      "detail": "Most new customers start on the Free Plan with $100 in credits and can earn up to $100 more through eligible activities. If you have or previously had an AWS account, you don’t qualify.",
      "prepare": "Use the standard signup. Most new customers don’t need a payment method, though AWS may request one to verify identity. Back up your work before the credits expire.",
      "billing": "AWS suspends access after six months or when credits run out, whichever comes first. You have 90 days to upgrade to a paid plan to recover your data. After that, AWS deletes it.",
      "apply": "https://signin.aws.amazon.com/signup?request_type=builderId",
      "source": "https://aws.amazon.com/free/free-tier-faqs/",
      "info": "https://aws.amazon.com/free/",
      "action": "Start with AWS"
    },
    {
      "id": "cloud-trial",
      "logo": "google-cloud.svg",
      "name": "Google Cloud Free Trial",
      "type": "credit",
      "roles": [
        "general"
      ],
      "benefit": "$300 for 90 days",
      "access": "New customers",
      "audience": "New cloud users building supporting infrastructure",
      "catch": "Excludes the Gemini API in AI Studio.",
      "detail": "You must be new to the trial and have no history of paid use of Google Cloud, Maps Platform or Firebase. A valid payment method is required.",
      "prepare": "Use eligible infrastructure services. This credit cannot pay for the Gemini API in AI Studio or Google Antigravity. Gemini platform services are also excluded for trial starts or upgrades on or after November 16, 2026.",
      "billing": "Without a paid upgrade, Google stops the projects when you use up $300 or reach 90 days. If you upgrade, you pay for uncovered usage and keep leftover credit only until the original expiration date.",
      "apply": "https://console.cloud.google.com/freetrial",
      "source": "https://docs.cloud.google.com/free/docs/free-cloud-features",
      "action": "Start the cloud trial"
    },
    {
      "id": "replit-pro",
      "logo": "replit.png",
      "name": "Replit Pro",
      "type": "plan",
      "roles": [
        "founder"
      ],
      "benefit": "2 months free",
      "access": "Business email verification",
      "audience": "Founders and teams with an eligible company email",
      "catch": "One offer per person. Personal email addresses don’t qualify.",
      "detail": "Sign up between December 10 and December 31, 2026, with a work email on a domain Replit accepts. An address linked to a Replit account with an existing subscription is ineligible.",
      "prepare": "Select Claim two free months and verify your work email. The offer closes December 31 at 11:59 p.m. Pacific. Confirm that you see the promotion before you continue.",
      "billing": "The two months start when you verify your email. No credit card is required. Replit’s offer terms don’t specify renewal after the promotion. Check the workspace billing settings before adding a payment method.",
      "deadline": "2026-12-31",
      "deadlineZone": "America/Los_Angeles",
      "apply": "https://replit.com/holiday-promo-2026",
      "source": "https://replit.com/holiday-promo-2026",
      "action": "Open the two-month offer"
    },
    {
      "id": "aws-activate",
      "logo": "aws.png",
      "name": "AWS Activate",
      "type": "credit",
      "roles": [
        "founder"
      ],
      "benefit": "$1,000 to start for founders",
      "access": "Application",
      "audience": "Self-funded or provider-backed startups",
      "catch": "Requires an AWS Paid Tier account.",
      "detail": "For a startup founded in the last 10 years, before Series B. You must be new to Activate credits or requesting more than your previous award. Self-funded startups can apply for $1,000 and selected teams may reach $5,000 over time.",
      "prepare": "Use your company email for the AWS Activate profile and the application. Link a paid AWS account. For Portfolio, request an Org ID from your Activate Provider. Approved Portfolio awards can reach $200,000.",
      "billing": "Check the award’s expiration date and eligible services in the AWS Billing and Cost Management console. The paid account can incur charges for uncovered usage and services you keep running after credits end.",
      "apply": "https://aws.amazon.com/startups/join?destination=/credits/apply",
      "source": "https://aws.amazon.com/startups/credits/",
      "action": "Apply for Activate",
      "info": "https://aws.amazon.com/startups/faq/"
    },
    {
      "id": "cloud-startups",
      "logo": "google-cloud.svg",
      "name": "Google Cloud for AI Startups",
      "type": "credit",
      "roles": [
        "founder"
      ],
      "benefit": "Up to $350,000 over 2 years",
      "access": "Application",
      "audience": "Venture-backed AI startups building with Gemini",
      "catch": "Year two covers only 20% of eligible usage.",
      "detail": "This route targets AI startups founded within five years, with a pre-seed or seed round in that period or a Series A round within 12 months. Google expects Gemini to be central to the product. Prior Google Cloud credits cannot exceed $5,000.",
      "prepare": "Gather company, funding and billing details and describe how the product uses or will use Gemini. Google decides which grant tier applies.",
      "billing": "For AI-first startups, year one can cover 100% of eligible usage up to $250,000. Year two covers 20% up to $100,000. You pay the balance. Third-party models are billed separately.",
      "apply": "https://cloud.google.com/startup/apply?pt=AI#application-form",
      "source": "https://cloud.google.com/startup/ai",
      "action": "Apply with Google Cloud"
    },
    {
      "id": "microsoft",
      "logo": "microsoft.ico",
      "name": "Microsoft for Startups",
      "type": "credit",
      "roles": [
        "founder"
      ],
      "benefit": "Up to $150,000 on the standard path",
      "access": "Application",
      "audience": "Founders building their own software product",
      "catch": "Card required. Azure switches to pay-as-you-go automatically.",
      "detail": "For privately held, for-profit companies that own their software, are based where Azure operates and have not raised Series C or received over $350,000 in free Azure credits. Agencies, consultancies, schools, government bodies and crypto miners are excluded.",
      "prepare": "New to Azure? Select Get started now and verify with LinkedIn. The initial $200 lasts up to 90 days. Business verification can unlock $4,800 more for up to 180 days. Later awards depend on milestones. Startups backed by a Microsoft Investor Network member may qualify for up to $350,000 with a referral code.",
      "billing": "Activate credits within 90 days of accepting the agreement. A payment card is required. Azure bills uncovered usage and switches to pay-as-you-go when your credits expire or run out.",
      "apply": "https://www.microsoft.com/en-us/startups",
      "source": "https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application",
      "action": "Open Microsoft for Startups",
      "info": "https://learn.microsoft.com/en-us/startups/microsoft-for-startups/mfs-faqs"
    },
    {
      "id": "cloudflare-startups",
      "logo": "cloudflare.png",
      "name": "Cloudflare for Startups",
      "type": "credit",
      "roles": [
        "founder"
      ],
      "benefit": "Up to $350,000 for one year",
      "access": "Application",
      "audience": "For-profit tech startups up to Series B",
      "catch": "Requires a payment method. Workers AI and AI Gateway are excluded.",
      "detail": "First-time applicants must have a tech product, live website, public social profile and a company founded within 10 years. The $10,000 tier includes self-funded teams with under $1 million raised. Higher tiers require partner funding. Subsidiaries of established companies are excluded.",
      "prepare": "Select Apply now and use an email on your company domain. Check the 12-month funding window. Partner-backed tiers offer $100,000 or $350,000, with $5 million raised required for the top tier. Existing Enterprise customers are excluded.",
      "billing": "Credits end after a year or when used up. R2 and PlanetScale have separate caps. Cloudflare bills your payment method for overages, excluded products and ongoing paid usage after credits expire.",
      "apply": "https://www.cloudflare.com/startups/",
      "source": "https://www.cloudflare.com/startups/",
      "action": "Open the startup application"
    },
    {
      "id": "pack-plan",
      "logo": "github.png",
      "name": "GitHub Education · AI",
      "roles": [
        "student"
      ],
      "type": "plan",
      "access": "Student verification",
      "audience": "Students verified by GitHub Education",
      "benefit": "Free AI tools · Camber",
      "catch": "Each partner sets its own limits and redemption terms.",
      "detail": "Apply for the Pack with proof of enrollment. Camber offers free access while you’re enrolled.",
      "prepare": "Open your education benefits, find the partner by name, and follow its redemption link. Confirm availability for your account.",
      "billing": "Camber Student resets monthly and excludes GPU nodes. Check each partner’s limits and billing terms before activating.",
      "apply": "https://github.com/settings/education/benefits",
      "source": "https://education.github.com/pack",
      "action": "Open education benefits"
    },
    {
      "id": "pack-credit",
      "logo": "github.png",
      "name": "GitHub Education · Cloud",
      "roles": [
        "student"
      ],
      "type": "credit",
      "access": "Student verification",
      "audience": "Students verified by GitHub Education",
      "benefit": "Cloud credits · Heroku, MongoDB",
      "catch": "Each partner sets its own limits and redemption terms.",
      "detail": "Apply for the Pack with proof of enrollment. Heroku offers $13 per month for 24 months. MongoDB offers $50 in credits.",
      "prepare": "Open your education benefits, find the partner by name, and follow its redemption link. Confirm availability for your account.",
      "billing": "Heroku credits don’t roll over or renew. Apply your Atlas code within 90 days. MongoDB requires a valid credit card or linked PayPal account. Check each partner’s limits and billing terms before activating.",
      "apply": "https://github.com/settings/education/benefits",
      "source": "https://education.github.com/pack",
      "action": "Open education benefits"
    }
  ],
  "lastScan": "2026-12-24"
}

if (typeof module !== 'undefined') module.exports = catalog
