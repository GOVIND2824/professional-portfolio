# Govind Aggarwal · Professional portfolio

**[Visit the live portfolio](https://govind-aggarwal.pages.dev/)** &nbsp; · &nbsp; [Projects](https://govind-aggarwal.pages.dev/projects) &nbsp; · &nbsp; [Experience](https://govind-aggarwal.pages.dev/experience) &nbsp; · &nbsp; [Resume](https://govind-aggarwal.pages.dev/resume) &nbsp; · &nbsp; [Contact](https://govind-aggarwal.pages.dev/contact)

I study how people make decisions with data. I built this portfolio so you can try the decisions behind my projects, from checking an unusual electricity reading to balancing traffic in a wireless network.

[![Govind Aggarwal • Computer Science and Mathematics • Live portfolio](dist/cards/profile.jpg)](https://govind-aggarwal.pages.dev/)

## Project videos

[Watch all six walkthroughs](https://govind-aggarwal.pages.dev/demos) or [jump to the wireless network simulation](https://govind-aggarwal.pages.dev/demos#portfolio). Each video includes on-screen captions and a written guide. The gallery loads video on demand.

## Try the projects

| Project | What you can do |
| --- | --- |
| [CUESG](https://govind-aggarwal.pages.dev/projects/cuesg) | Compare March’s energy spike with a sample bill and find the discrepancy. |
| [QualiFlow AI](https://govind-aggarwal.pages.dev/projects/qualiflow-ai) | Check a suggested complaint category and decide whether it needs a second review. |
| [Wireless networks](https://govind-aggarwal.pages.dev/projects/wireless-networks) | Change the sensor count and packet rate to see when the relay starts dropping packets. |
| [Resume screener](https://govind-aggarwal.pages.dev/projects/resume-screener) | Match a sample profile with a job description and inspect each missing skill. |
| [Community Q&A](https://govind-aggarwal.pages.dev/projects/community-qa) | Read about the app I built at NullClass or [open the live Stack Overflow clone](https://govindstack-overflow-clone.netlify.app/). |

The demos use illustrative data. The research page presents the results of the original study separately.

## How the site works

- **Explore by interest** changes which projects, experience and skills appear first. Each of the eight interests has its own shareable link. Try [AI and ML](https://govind-aggarwal.pages.dev/ai-ml), [data analytics](https://govind-aggarwal.pages.dev/data-analytics) or [software development](https://govind-aggarwal.pages.dev/software-development).
- **Selected work** pairs looping video with static covers. Visitors can pause playback, switch exhibits and inspect the data behind them.
- **Ask Govind** searches prepared answers locally. It makes no external AI requests.
- **Accessibility** includes keyboard navigation, larger text, higher contrast, underlined links and reduced motion. Preferences stay in the current browser.

## Run locally

The site uses HTML, CSS and browser JavaScript with no runtime packages. Use Node.js 22 or later. No package installation is required for the preview or tests.

```sh
git clone https://github.com/GOVIND2824/professional-portfolio.git
cd professional-portfolio
npm start
```

Open [localhost on port 8000](http://127.0.0.1:8000/). Use sample details in the local enquiry form. It previews your message without sending it. Only the [live contact form](https://govind-aggarwal.pages.dev/contact) handles enquiries, attachments and receipts.

## Check the source

Run `npm test` from the repository root. The checks cover navigation, rendering, sample interactions, accessibility settings, sharing metadata and file validation. They run without sending mail.

| File | Purpose |
| --- | --- |
| [dist/content.js](dist/content.js) | Project descriptions, skills, internship experience and exhibit data |
| [dist/portfolio.js](dist/portfolio.js) | Routing, keyboard controls, interactive examples and prepared answers |
| [dist/enquiry.js](dist/enquiry.js) | Enquiry fields, local preview, validation and the delivery client |
| [dist/settings.js](dist/settings.js) | Availability and work preferences |
| [scripts/layout.html](scripts/layout.html) | Shared page template |
| [scripts/build.cjs](scripts/build.cjs) | Generates direct links, search metadata, the sitemap and Cloudflare routing rules |
| [scripts/cards.cjs](scripts/cards.cjs) | Renders the 18 share images from exhibit covers |

The generated images are included. To regenerate them, install the optional `sharp` package with `npm install --no-save --no-package-lock sharp`, make DM Sans and Space Grotesk available to the system, then run `node scripts/cards.cjs`.

## Deployment and privacy

Cloudflare Pages builds each update to `main` with `npm run build` and publishes only `public/`. The build creates 25 main URLs plus the views that remember a selected interest. Visitors can open or refresh each link directly.

To change the availability shown to recruiters, edit [dist/settings.js](dist/settings.js). Set `available` to `false` to pause applications, or update `roles`, `work` and `relocation` to change the wording. The change goes live after a successful deployment from `main`.

The production build verifies the resume, portrait and public contact configuration against fixed checksums before copying them from the previous release. For a fresh deployment, `PORTFOLIO_LOCAL_SOURCE` can point to an existing release directory or `PORTFOLIO_SOURCE` to its HTTPS origin. By default, the build retries transient failures on the live portfolio. To make recovery independent of the primary site, set `PORTFOLIO_BACKUP_SOURCE` to a second HTTPS origin with a known good release. All three checksums still apply. If validation fails, the build stops before replacing the previous output.

To build offline, keep `assets/Govind_Aggarwal_Resume.pdf`, `assets/govind-aggarwal.jpg` and `enquiry.js` in a local release directory outside this repository. Set `PORTFOLIO_LOCAL_SOURCE` to that directory and run `npm run build`. Run `npm test` to check the public preview, including routes, sharing cards, project links and recovery from interrupted downloads.

 The public source preview keeps submissions in the browser. Google account credentials, tracker contents and visitor messages are never part of the site build.

[GitHub](https://github.com/GOVIND2824) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/govind-aggarwal-25a237288/) &nbsp; · &nbsp; [Other portfolio](https://govind-aggarwal.vercel.app/)
