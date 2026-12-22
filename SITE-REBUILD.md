# ClaimSphere RCM — Site Rebuild

A full rebuild of the ClaimSphere RCM marketing site. The previous site (a
client-rendered Create React App SPA in `frontend/`) was migrated to a
server-rendered **Next.js** app in `web/`, restructured to mirror the reference
site the client supplied (usamedworks.com) **in ClaimSphere's own navy / teal /
green theme, with all copy rewritten from scratch** (no competitor content
copied).

The old `frontend/` (CRA) and `backend/` (FastAPI) folders are left untouched.
The live app is `web/`.

---

## Tech stack

- **Next.js 15** (App Router) + **React 19**, JavaScript/JSX (no TypeScript, to
  reuse the existing components).
- **Tailwind CSS** + **shadcn/ui** (Radix primitives) + **lucide-react** icons +
  **sonner** toasts.
- Fully **SSR / SSG** — every page is statically generated (`generateStaticParams`
  + `generateMetadata`), with per-page metadata, canonical URLs, OpenGraph, a
  `sitemap.xml`, `robots.txt`, and JSON-LD structured data.
- Forms post to the site's own `/api/lead` route, which emails through
  **Resend** (see "Forms & email" below).

---

## Run it

```bash
cd web
npm install
npm run dev      # http://localhost:3000 (we developed on -p 4500)
npm run build    # production build — ~77 static pages
```

---

## Pages

| Route | What it is |
|-------|------------|
| `/` | Landing page (see section order below) |
| `/services` | Services index |
| `/services/[slug]` | 7 service detail pages (SSG) |
| `/specialties` | Specialties index |
| `/specialties/[slug]` | 19 specialty detail pages (SSG) |
| `/blog` | Blog listing with category filter + search |
| `/blog/[slug]` | 40 blog posts (SSG) |
| `/about` | About page |
| `/contact` | Dedicated contact page + Google map |
| `/privacy-policy` | Privacy policy |
| `sitemap.xml`, `robots.txt` | SEO |

---

## Landing page section order

Mirrors the reference site, rendered in ClaimSphere's theme:

`Hero → TrustBar → Our Services → How It Works → Start Now (stats) →
Trust Badges → Why ClaimSphere (values) → Who Are We (+ pain-point form) →
Specialties → Why Choose Us → Google rating band → Testimonials →
Nationwide Reach → In-House vs ClaimSphere (compare) → Free RCM Audit →
FAQs → Contact → Final CTA → Footer`

- **Hero** — two-column: animated headline + inline lead form (left), photo with
  floating metric cards (right).
- **Who Are We** — company copy (left) + a pain-point checkbox lead form (right).
- **Colour rhythm** — dark navy sections (Hero, How It Works, Why ClaimSphere,
  Testimonials, Compare, FAQ, Footer) are always separated by light sections; no
  two dark sections are adjacent.
- **Leadership (Team)** — built but currently **hidden** in `web/app/page.js`
  (re-add before FAQs when real team photos/bios exist).
- **WhatsApp button** — floating click-to-chat button, bottom-right.

---

## Services

Renamed to match the reference's service names, each with its own SSG page:

Revenue Cycle Management · Medical Billing Services · Medical Billing Audit ·
Eligibility Verification · Denial Management · Credentialing Services ·
Medical Coding.

Per-page content (`web/data/service-content.js`) was authored in-house — original
wording, structure informed by comparable industry pages, no competitor facts.

**Service page hero** (client request, Dec 2026): copy on the left (service label,
two-part headline with a highlighted ending, intro paragraph) and a lead form on
the right (`web/components/ServiceHeroForm.jsx`: Name, Email, Phone, Average
Monthly Collection, Message, SMS consent). Hero copy lives in `serviceHero` in
`web/data/service-content.js`; leads post via `submitLead` tagged
`Service Page: <service>`. Applies to the 7 service pages only; specialty pages
keep the photo hero.

## Specialties

19 specialties, each with an SSG detail page and rephrased content.

## Blog

- **40 posts** total (10 pre-existing + 30 new). The 30 new posts were authored
  in-house, topic/structure informed by the reference's 30 posts, **fully
  rewritten** — no competitor name or facts, defensible claims only, real
  widely-published codes in the reference tables.
- **Renderer** (`web/components/BlogPost.jsx`) supports a lightweight markup:
  `**Heading**`, `- bullet`, `1. numbered`, `| markdown | tables |`, `[IMG:src]`,
  and inline `**bold**`.
- **Post layout** — enlarged navy hero (copy left, image right, like the detail
  pages) with the article in a wide white container below.
- **Images** — see "Images" below.

## Images

No photo repeats anywhere on the site (client request, Dec 2026). Every photo is
hand-assigned to one place in `web/data/page-images.js`: the 4 home sections, 2
per service page, 3 per specialty page (hero + overview show the specialty, the
third is a billing/team shot), and 1 per blog post (shared by its hero, listing
card and related card). 115 photos in total, all free-licence Unsplash.

- A duplicate id throws when that file loads, so `next build` fails.
- **One photo per stock shoot.** Two photos from the same shoot (e.g. the same
  model, mirrored) read as a repeat, so the same check also fails the build when
  two ids were uploaded within an hour of each other (the number after `photo-`
  is the upload time). Pick a photo from a different shoot.
- A page with no entry also fails the build (`web/lib/images.js`), rather than
  silently reusing a photo. When adding a page or post, add a **new** photo id.

## Copy style

No em dashes (—) or en dashes (–) in site copy, titles, or meta descriptions
(client request, Dec 2026: it reads as AI-written). Use a comma, colon, full
stop, or `|` in page titles instead.

## Footer social links

Set once in `socialLinks` in `web/lib/site.js` (LinkedIn, Instagram, Facebook,
X) and reused by the footer icons and the Organization JSON-LD `sameAs`. The X
icon is an inline SVG of the current X logo (lucide only ships the old bird).

## Forms & email

All six lead forms (home hero, Who Are We, home contact, pricing modal,
`/contact`, service-page hero) use the `useLeadForm()` hook
(`web/lib/useLeadForm.js`), which checks the fields and then calls
`submitLead()` in `web/lib/submitLead.js`, which posts to
`web/app/api/lead/route.js`. That route sends two emails through
the Resend API (email content in `web/lib/leadEmail.js`):

1. **Lead notification** to the team (`LEAD_NOTIFY_TO`), listing every field,
   the form name and the page it came from. Hitting Reply answers the visitor.
2. **Confirmation** to the visitor: "we received your request, we'll contact
   you within 24 hours", a "What you sent us" table, and "We'll talk to you
   soon". Replies go to `LEAD_REPLY_TO`. Anyone can type someone else's
   address into a form, so the visitor's copy of the table is cleaned:
   links, domains and email addresses become "[link removed]", text over 500
   characters is cut, and a phone number only shows if it looks like one.
   This stops spammers using our domain to send their links. The team's copy
   keeps everything exactly as typed.

**No database.** The team notification email *is* the record of each lead,
so don't delete them (file them under a label instead). Resend only relays
mail and keeps logs briefly, and Vercel keeps nothing. For a backup, list a
second address in `LEAD_NOTIFY_TO`.

**Where the templates live:** both emails are plain HTML built in code
(`web/lib/leadEmail.js`) each time a form is sent, then handed to Resend's
API. Nothing is set up in the Resend dashboard. To change the wording or
look, edit that file and redeploy.

If the notification fails the visitor sees an error toast (so they can retry or
call); if only the confirmation fails, it is logged and the lead still counts.

**What the visitor sees** (same on all six forms):
- **Empty required field, or an email / phone that isn't valid:** a red border
  and a message under each problem field ("Please enter your email address."),
  the cursor jumps to the first one, and nothing is sent. Each message clears
  as soon as that field is edited. The rules live in
  `web/lib/leadValidation.js` and the server uses the same email and phone
  checks.
- **While sending:** the button shows a spinner ("Submitting..." / "Sending...")
  and can't be pressed twice.
- **Sent:** a green toast, "Thank you! We received your request. We'll be in
  touch within 24 hours. A confirmation email is on its way to your inbox."
  The form empties; the pricing pop-up also closes.
- **Not sent:** a red toast, "Your request wasn't sent", with the reason (no
  internet connection, server or email problem, too many tries, message too
  long) and a **Call us** button. What they typed stays in the form.

Required fields: name, email and phone on the home hero, Who Are We and
service-page forms; name and email on the two contact forms (phone optional);
every field on the pricing form, including specialty and at least one
solution.

**SMS consent notice:** every form collects a phone number, so every form
shows the same notice (`SmsConsent` in `web/components/LeadFormParts.jsx`)
just above its submit button. Change the wording there once.

**Spam protection:** a hidden honeypot field (`web/components/Honeypot.jsx`,
must be inside every form), server-side validation, and a best-effort limit of
5 submissions per IP per 10 minutes. For stronger limits, add a Vercel Firewall
rate-limit rule on `/api/lead`.

**Setup (one time):**
1. Create a Resend account and add the domain `claimspherercm.com`. Add the DNS
   records Resend shows (DKIM/SPF) at the domain's DNS host; a DMARC record is
   recommended. Until the domain is verified, Resend only delivers test emails
   to the account owner's own address.
2. Create an API key and set the variables from `web/.env.example` in Vercel
   (Project > Settings > Environment Variables), then redeploy.
3. Without `RESEND_API_KEY`, production forms return an error (and log it);
   `npm run dev` logs the emails to the terminal instead of sending.

Free plan: 3,000 emails/month, 100/day. Each lead uses 2.

## Contact page

Dedicated `/contact` page: hero, contact info + form (Name / Email / Phone /
Avg. Monthly Collection / Message), and an embedded **Google map** pinned to the
office address. Footer "Contact" links here.

---

## SEO / structured data

- Per-page `generateMetadata`, canonical URLs, OpenGraph.
- JSON-LD: Organization, MedicalBusiness, Service, ItemList, Article,
  Review/AggregateRating, FAQPage.
- `sitemap.xml` covers all static + service + specialty + blog + contact routes;
  `robots.txt` in place.

---

## ⚠️ Before launch — replace placeholder / unverified data

These are marked with `NOTE:` comments in code. **Do not ship as-is.**

1. **Review ratings** (`web/data/trustBadges.js`, `web/data/reviews.js`) — Google
   4.9 / 248, Serchen 4.8, Trustpilot 4.9 were provided as real. Add each
   platform's **public profile URL** so the badges link out and are verifiable
   (Google/Trustpilot require their marks link to your real rating).
2. **"SOC 2 Certified"** badge in the footer — confirm ClaimSphere actually holds
   SOC 2, or remove it.
3. **ONC "Authorized Certification Body"** badge — **deliberately NOT added.**
   ONC-ACB is a federal designation held only by health-IT certification labs
   (Drummond, Leidos, ICSA, SLI), listed publicly on the CHPL. A billing company
   claiming it would be a false federal-authorization claim. Only add if
   ClaimSphere is genuinely listed on the CHPL.
4. **Performance figures** — 99% clean-claim, 7 days in AR, 32% denial reduction,
   the "Start Now" stat tiles, and the Why-Choose-Us claims (5+ years, all-50-
   states coverage) are placeholder/positioning values. Confirm with the client.
5. **Comparison / pricing** — the in-house-vs-ClaimSphere copy uses generic cost
   categories (no specific dollar figures). Real pricing model still needed for a
   proper side-by-side.
6. **Testimonials** (`web/data/mock.js`) — placeholder names/quotes; the
   AggregateRating JSON-LD on the home page is built from them. Replace with real,
   attributable reviews or gate the schema.
7. **Leadership / Team** (`web/data/team.js`) — placeholder names + avatar
   images; the section is hidden until real people are supplied.
8. **WhatsApp number** (`web/components/WhatsAppButton.jsx`) — derived from the
   company phone `+1 (307) 400-1621`; confirm that line is WhatsApp-enabled or set
   the correct number.
9. **Contact map** — uses Google's keyless embed; swap to a Google Maps Embed API
   key if you want it guaranteed/branded.

---

## Follow-ups not yet built (originally P2)

- Analytics (GA4 / Vercel), a chat widget, a HIPAA cookie-consent banner.
- Downloadable cheat-sheet PDFs (the reference offers them; we dropped the
  "Download PDF" headings rather than ship dead buttons).
