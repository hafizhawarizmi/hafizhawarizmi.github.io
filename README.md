# Hafiz Hawarizmi — Cybersecurity Portfolio + Decap CMS

This version keeps the original dark portfolio design and moves editable content into JSON files managed through Decap CMS.

## What can be edited in the dashboard?

Open `https://hafizhawarizmi.github.io/admin/` after deployment. The CMS has sections for:

- Profile & About
- Work Experience
- Certifications
- Projects & Labs
- Skills & Technologies
- Education
- Contact & Social Links

The public website reads the JSON files in `content/`. You no longer need to edit HTML for normal content changes.

## Install / update on GitHub Pages

1. Download and extract this package.
2. In your repository `hafizhawarizmi.github.io`, upload the **contents** of this folder to the repository root (not the containing folder). Replace `index.html` and `style.css`; add `script.js`, `admin/`, and `content/`.
3. Commit the changes to the `main` branch.
4. Wait for GitHub Pages to deploy.
5. Visit `https://hafizhawarizmi.github.io` to check the public portfolio.

## Important: authentication is a separate setup step

GitHub Pages is static hosting and cannot safely hold a GitHub OAuth client secret. Decap CMS needs a secure OAuth handler for the GitHub backend. The config is intentionally set to a placeholder:

`base_url: https://YOUR-OAUTH-PROXY.example.com`

Before login can work, deploy an OAuth proxy (for example, the Cloudflare Worker template linked in the official Decap docs), create a GitHub OAuth App, and replace the placeholder with your deployed proxy hostname. Set the GitHub OAuth App Homepage URL to the proxy URL and its callback URL to the same URL plus `/callback`. Store the OAuth client secret only as a Worker secret/environment variable, never in this repository or `config.yml`.

Official setup guide: https://decapcms.org/docs/backends-overview/ (see “Using Github with an OAuth Proxy”). Cloudflare Worker template: https://github.com/sterlingwes/decap-proxy

The CMS is not private merely because the admin URL is obscure. GitHub authentication and repository write permissions are the access control. Only authorize the GitHub account(s) that should edit this repository.

## Content accuracy and privacy checklist

- Verify certification names, issuers, dates, and verification URLs before publishing.
- Replace the LinkedIn and email placeholders in Profile & About / Contact.
- Current project entries are explicitly labelled as lab/research outlines. Update status and evidence only after you have actually completed the work.
- Do not publish company-confidential details, customer names, internal IPs, screenshots containing personal data, credentials, or security findings without authorization.

## File structure

- `index.html` — public portfolio structure
- `style.css` — visual design
- `script.js` — loads and renders the JSON content
- `content/*.json` — portfolio content edited by the CMS
- `admin/index.html` — Decap CMS application
- `admin/config.yml` — CMS backend and editor fields

## Local preview

Because the website fetches JSON files, run a local static server from this folder (do not open `index.html` as a `file://` URL). For example, with Python installed:

`python -m http.server 8000`

Then open `http://localhost:8000`. The CMS GitHub login still requires the configured OAuth proxy.
