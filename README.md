# ARNAOL Labs — Collaborative Software Development Studio Portfolio

A complete, responsive, dark-first portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** for our three-developer engineering collective: **Janaki Ram Pedireddi**, **Anusha Mudunuru**, and **Lokesh Yegireddy**.

> **Brand Configuration:** `ARNAOL Labs` (*Build. Automate. Innovate.*) is centralized in [`src/config/brand.ts`](src/config/brand.ts) alongside two alternative suffix options (`ARNAOL Systems` and `ARNAOL Studio`). Updating `brandConfig.name` rebrands the entire application.

---

## Key Features

- **Dark-First Theme + Light Mode Toggle** with early FOUC-prevention and `prefers-reduced-motion` support.
- **Interactive Hero Architecture Blueprint** illustrating full-stack, AI agents, cloud/DevOps, mobile, workflow automation, and BI layers.
- **Team & Collective Section** with unique accent-coded developer cards, expandable technical skill matrices, LinkedIn profile links, and initials-based avatars ready for photo replacement.
- **9 Expandable Service Categories** with direct CTA handoff that pre-selects the matching Project Type in the contact form.
- **Filterable Portfolio & Dedicated Case Study Pages (`/projects/[slug]`)** covering 10 projects with sanitized visuals, authenticity notes, and individual contributor attribution.
- **Confidential Work Section** (`"Not Every Solution Can Be Public."`) explaining standalone, console, and private client work without exposing NDA material.
- **Interactive 9-Domain Tech Ecosystem** filterable by developer (`Janaki Ram`, `Anusha`, `Lokesh`).
- **5-Step Development Process Timeline** (`Discover` -> `Design` -> `Develop` -> `Deploy` -> `Support`) + grounded **Why Work With Us** pillars.
- **Validated Inquiry Form (`/api/contact`)** with honest environment-variable-backed Resend/Webhook delivery and prefilled Email Draft + WhatsApp fallbacks.

---

## Centralized Content Configuration

Edit these files to update content without rewriting UI components:

- **Brand identity, copy & suggested names:** `src/config/brand.ts`
- **Contact placeholders, Email/WhatsApp builders & social links:** `src/config/contact.ts`
- **Team profiles & photo paths (`avatarUrl`):** `src/data/team.ts`
- **Services & deliverables:** `src/data/services.ts`
- **Projects & case studies:** `src/data/projects.ts`
- **Technology ecosystem & member ownership:** `src/data/technologies.ts`
- **5-step delivery workflow:** `src/data/process.ts`

---

## Local Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment variables
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build

```bash
npm run lint
npm run build
npm start
```

---

## Environment Variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Studio contact email (`janakirampedireddi@gmail.com` default) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | WhatsApp digits with country code (`918008397100` default) |
| `NEXT_PUBLIC_WHATSAPP_DISPLAY` | Public | Display label for WhatsApp (`+91 80083 97100`) |
| `NEXT_PUBLIC_PHONE_NUMBER` | Public | `tel:` dial number (`+918008397100` default) |
| `CALLMEBOT_APIKEY` / `CALLMEBOT_PHONE` | Server | Free personal WhatsApp alert delivery in `POST /api/contact` |
| `WHATSAPP_CLOUD_ACCESS_TOKEN` / `WHATSAPP_CLOUD_PHONE_NUMBER_ID` | Server | Official Meta WhatsApp Cloud API background delivery |
| `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` / `TWILIO_WHATSAPP_FROM` | Server | Optional Twilio WhatsApp API background delivery |
| `CONTACT_WEBHOOK_URL` | Server | Optional n8n / automation webhook (receives preformatted `whatsappMessage`) |
| `RESEND_API_KEY` / `CONTACT_TO_EMAIL` | Server | Optional Resend API email delivery |

> If no server-side provider variable is set, `/api/contact` returns HTTP `501` and the UI guides the visitor to use the prefilled **WhatsApp (Prefilled)** or **Open Email Draft** buttons rather than falsely claiming a background message was sent.

---

## Deploying to Vercel (Full-Stack with `/api/contact`)

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new) (or Netlify / Render / Railway / Cloudflare).
3. Leave the default **Next.js** build command (`npm run build`) and output settings.
4. Add your desired environment variables (`CALLMEBOT_APIKEY`, `RESEND_API_KEY`, or `CONTACT_WEBHOOK_URL`) in **Project Settings -> Environment Variables**.
5. Click **Deploy**.

---

## Deploying to GitHub Pages via GitHub Actions

This repository includes [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml) which runs ESLint, TypeScript typechecking, Vitest unit tests, builds a static Next.js export (`output: "export"`), and deploys `./out` to GitHub Pages.

1. In your GitHub repository, open **Settings -> Pages**.
2. Under **Build and deployment -> Source**, select **GitHub Actions**.
3. Push to `main` (or run **Actions -> Deploy Next.js site to Pages -> Run workflow**).
4. Optional: To enable background form submissions on GitHub Pages (which has no Node.js server), add a repository variable `NEXT_PUBLIC_CONTACT_ENDPOINT` under **Settings -> Secrets and variables -> Actions -> Variables** pointing to an external webhook/serverless endpoint (e.g., an n8n webhook, Azure Function, or Cloudflare Worker). Otherwise, visitors can submit via the one-click **WhatsApp (Prefilled)**, **Open Email Draft**, and **Call Now** actions.
