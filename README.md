# Govind Aggarwal · Professional portfolio

**[Visit the live portfolio](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/)** &nbsp; · &nbsp; [Projects](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/#projects) &nbsp; · &nbsp; [Experience](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/#experience) &nbsp; · &nbsp; [Contact](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/#contact)

I study how people make decisions with data. I built this portfolio so you can try the decisions behind my projects, from checking an unusual electricity reading to balancing traffic in a wireless network.

[![Govind Aggarwal • Computer Science and Mathematics • Live portfolio](dist/cards/profile.jpg)](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/)

## Try the projects

| Project | What you can do |
| --- | --- |
| [CUESG](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/work/cuesg.html) | Compare March’s energy spike with a sample bill and find the discrepancy. |
| [QualiFlow AI](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/work/qualiflow-ai.html) | Check a suggested complaint category and decide whether it needs a second review. |
| [Wireless networks](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/work/wireless-networks.html) | Change the sensor count and packet rate to see when the relay starts dropping packets. |
| [Resume screener](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/work/resume-screener.html) | Match a sample profile with a job description and inspect each missing skill. |
| [Community Q&A](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/work/community-qa.html) | Read about the app I built at NullClass or [open the live Stack Overflow clone](https://govindstack-overflow-clone.netlify.app/). |

The demos use illustrative data. The research page presents the results of the original study separately.

## How the site works

- **Explore by interest** changes which projects, experience and skills appear first. Each of the eight interests has its own shareable link. Try [data analytics](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/focus/data-analytics.html) or [software development](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/focus/software-development.html).
- **Selected work** pairs looping video with static covers. Visitors can pause playback, switch exhibits and inspect the data behind them.
- **Ask Govind** searches prepared answers locally. It makes no external AI requests.
- **Accessibility** includes keyboard navigation, larger text, higher contrast, underlined links and reduced motion. Preferences stay in the current browser.

## Run locally

The site uses HTML, CSS and browser JavaScript with no runtime packages. Serve the `dist` directory at the web root with Python 3.

```sh
git clone https://github.com/GOVIND2824/professional-portfolio.git
cd professional-portfolio
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost on port 8000](http://127.0.0.1:8000/). Use sample details in the local enquiry form. It previews your message without sending it. Only the [live contact form](https://govind-aggarwal-portfolio.surprisingbetta512.chatgpt.site/#contact) handles enquiries, attachments and receipts.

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

The Cloudflare Pages build uses `npm run build` and publishes only `public/`. The build creates 24 main URLs plus the views that remember a selected interest. Visitors can open or refresh each link directly.

The production build verifies the resume, portrait and public contact configuration against fixed checksums before copying them from the previous release. For a fresh deployment, `PORTFOLIO_LOCAL_SOURCE` can point to an existing release directory or `PORTFOLIO_SOURCE` to its HTTPS origin. The ongoing build uses the live portfolio by default. The public source preview keeps submissions in the browser. Google account credentials, tracker contents and visitor messages are never part of the site build.

[GitHub](https://github.com/GOVIND2824) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/govind-aggarwal-25a237288/) &nbsp; · &nbsp; [Other portfolio](https://govind-aggarwal.vercel.app/)
