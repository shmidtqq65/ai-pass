// Generated from data/catalog.json and the daily checks.
const catalog = {
  "checked": "2026-12-22",
  "profiles": {
    "student": "Student",
    "oss": "Open source",
    "teacher": "Educator",
    "founder": "Startup founder",
    "researcher": "Researcher",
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
      "prepare": "Other routes include a package with 500 dependent repos, 100 dependent packages or 200,000 monthly downloads, a recognized core role or critical infrastructure. Link to evidence. Anthropic reviews applications and also considers exceptions.",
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
      "billing": "The offer covers six months. Review the redemption email for the end date and any changes to your existing plan.",
      "apply": "https://openai.com/form/codex-for-oss/",
      "source": "https://developers.openai.com/community/codex-for-oss",
      "action": "Apply with OpenAI"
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
      "prepare": "Check the plan and price at checkout. Redeem by December 31, 2026. A prior 2025 student trial can still be eligible if it has expired.",
      "billing": "Google requires a qualifying payment method. At the end of the offer you generally pay the standard monthly price unless you cancel.",
      "apply": "https://one.google.com/ai-student",
      "source": "https://one.google.com/offer/studentoffer8?hl=en-US",
      "info": "https://gemini.google/students/",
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
      "billing": "A paid checkout is a different offer. If that is all you see, wait for the benefit to appear or contact GitHub Support.",
      "apply": "https://github.com/settings/education/benefits",
      "source": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students",
      "action": "Open education benefits"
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
      "billing": "The offer does not require a credit card. The $100 is for eligible Azure services within 12 months and cannot be cashed out.",
      "apply": "https://go.microsoft.com/fwlink/?linkid=2062405&clcid=0x409",
      "source": "https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/",
      "info": "https://azure.microsoft.com/en-us/free/students/",
      "action": "Start with Microsoft"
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
      "detail": "Propose research on how AI is deployed, its risks or its effects on society. The research question, relevance and applicant’s affiliation are reviewed.",
      "prepare": "Prepare a proposal, your institutional details and how you’ll use the API. OpenAI uses SurveyMonkey Apply. Reviews take place in March, June, September and December.",
      "billing": "US grants expire one year after issue. The credits apply to API use. Your ChatGPT plan is separate.",
      "apply": "https://openai.smapply.org/prog/openai_researcher_access_program/",
      "source": "https://help.openai.com/en/articles/10139500-researcher-access-program-faq",
      "info": "https://openai.com/form/researcher-access-program/",
      "action": "Open the application"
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
      "id": "gemini-api",
      "logo": "gemini.svg",
      "name": "Gemini API",
      "type": "plan",
      "roles": [
        "general"
      ],
      "benefit": "Free API tier",
      "access": "Usage limits",
      "audience": "Developers prototyping in Google AI Studio",
      "catch": "Terms may have changed. Check the provider before applying.",
      "detail": "Start with a personal Google account and a free project. Some projects require verification. Model availability and quotas can change.",
      "prepare": "Choose a model with a free tier. Use non-sensitive test material. Review Google’s data terms before sending anything private.",
      "billing": "Free quotas vary by model. Linking a billing account and upgrading changes how usage is billed.",
      "apply": "https://aistudio.google.com/apikey",
      "source": "https://ai.google.dev/gemini-api/docs/billing",
      "info": "https://ai.google.dev/gemini-api/docs/pricing",
      "action": "Open AI Studio"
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
      "detail": "New customers get $100 in credits upfront and can earn up to $100 more by completing eligible tasks. Only selected services are included in the Free Plan.",
      "prepare": "Choose the Free Plan at signup. AWS may request a payment method for identity verification. Keep a copy of anything you need before the plan ends.",
      "billing": "The Free Plan lasts up to six months or until the credits run out. The account closes unless you upgrade. Paid plans can incur costs.",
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
      "billing": "The trial ends when the credit runs out or 90 days pass. After a paid upgrade, costs beyond credits can be billed.",
      "apply": "https://console.cloud.google.com/freetrial",
      "source": "https://docs.cloud.google.com/free/docs/free-cloud-features",
      "action": "Start the cloud trial"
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
      "prepare": "Have a company profile, AWS account and Builder ID ready. For the Portfolio route, get an Org ID from your Activate Provider. Approved Portfolio grants can reach $200,000.",
      "billing": "These are usage credits on a paid account. Costs outside the grant, including uncovered services, can be billed.",
      "apply": "https://aws.amazon.com/startups/join?destination=/credits/apply",
      "source": "https://aws.amazon.com/startups/credits/",
      "action": "Apply for Activate"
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
      "billing": "The AI-first tier can cover 100% of eligible year-one spend up to $250,000. In year two it covers 20% up to $100,000. Remaining usage is yours to pay.",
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
      "benefit": "Up to $150,000 over time",
      "access": "Application",
      "audience": "Founders building their own software product",
      "catch": "Credit increases depend on verified progress.",
      "detail": "For privately held, for-profit companies that own their software, are based where Azure operates and have not raised Series C or received over $350,000 in free Azure credits. Agencies, consultancies, schools, government bodies and crypto miners are excluded.",
      "prepare": "On Microsoft’s page, choose Get started now and sign in. Have your LinkedIn profile, business email and company details ready. Add a referral code if your investor is part of Microsoft’s network. Initial approval does not grant the full amount.",
      "billing": "Available credit depends on eligibility, milestones and Azure usage. Check the balance and expiration in your portal. Paid usage beyond your credits may cost extra.",
      "apply": "https://www.microsoft.com/en-us/startups",
      "source": "https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application",
      "action": "Open Microsoft for Startups"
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
      "billing": "Check each partner’s expiration, payment method and renewal terms before activating. Credits cover eligible usage only.",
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
      "billing": "Check each partner’s expiration, payment method and renewal terms before activating. Credits cover eligible usage only.",
      "apply": "https://github.com/settings/education/benefits",
      "source": "https://education.github.com/pack",
      "action": "Open education benefits"
    }
  ],
  "lastScan": "2026-12-22"
}

if (typeof module !== 'undefined') module.exports = catalog
