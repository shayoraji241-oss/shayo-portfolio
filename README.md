# Raji Folashayo — Premium Portfolio Website

**Building Digital Experiences That Move Businesses Forward.**

The portfolio website of **Raji Folashayo**, E-commerce & Digital Commerce
Specialist (digital commerce since 2022) and Coach & Mentor for business and
life growth. It presents her five services, mentoring, four genuine store
projects (InnerStyle, 207ouest and Kutchara project videos, plus a CUPSHE
store screenshot — on each she helped with store design and development),
four genuine five-star Fiverr reviews (5.0 from 4), and links to her
professional profiles.

- **Live site:** free Netlify subdomain (`*.netlify.app`) — address added here
  once claimed and approved. No custom domain purchase for now.
- **Contact:** shayoraji241@gmail.com · WhatsApp +234 707 335 4682
- **Profiles:** [LinkedIn](https://www.linkedin.com/in/raji-folashayo) ·
  [Fiverr](https://www.fiverr.com/raji_f_nusroh) ·
  [Upwork](https://www.upwork.com/freelancers/~019aa7cb011ae92efb) ·
  [Contra](https://contra.com/raji_folashayo_tzelwwga) ·
  [Facebook](https://www.facebook.com/profile.php?id=61597594321974) ·
  [X](https://x.com/RajiShayo67298)

## Brand

- **Logo:** Concept A, *The Folded Ribbon* RF monogram (approved final) —
  `assets/logo-rf.svg` (dark backgrounds), `assets/logo-rf-light.svg`
  (light backgrounds), `assets/favicon.svg`.
- **Colours:** Deep Navy `#111827` · Refined Purple `#7654C8` ·
  Warm White `#F7F5F0` · Soft Lavender `#D8D2E5`.
- **Type:** Cormorant Garamond (display) + Manrope (text), via Google Fonts.
- **Layout (Option A, chosen by Raji):** smaller Folded Ribbon hero logo
  panel; the approved photograph appears exactly once, in About, with a
  small RF badge. Location is deliberately not shown anywhere on the site.
- **Content rule:** genuine information only — no invented projects,
  reviews, results or statistics.

## How it is built

A plain static site — no framework, no build step, no dependencies:

| File | Purpose |
| --- | --- |
| `index.html` | The homepage: hero, about, services, mentoring, why work with me, approach, portfolio, testimonials, connect, contact |
| `styles.css` | All styling (responsive, mobile menu, reduced-motion support) |
| `script.js` | Mobile menu, scroll reveal, one-video-at-a-time, screenshot viewer, testimonial slider, form validation + WhatsApp alternative |
| `thank-you.html` | Shown after the enquiry form is sent |
| `404.html` | Branded not-found page |
| `assets/` | Approved photograph, project videos + posters, CUPSHE screenshot, logo SVGs, favicon, 1200×630 social share image (`og-image.png`, source `og-image.svg`) |
| `robots.txt`, `sitemap.xml` | Search-engine discovery |
| `netlify.toml` | Netlify publish settings + security/cache headers |

## Publishing (Netlify)

1. Netlify → *Add new site → Import an existing project → GitHub →
   `shayoraji241-oss/shayo-portfolio`*.
2. **Build command:** none. **Publish directory:** `.` (repository root),
   as set in `netlify.toml`.
3. Claim the free site name (first choice: `raji-folashayo`, giving
   `raji-folashayo.netlify.app`; availability is only known at claim time).
4. **Before deploying publicly:** replace every
   `https://rajifolashayo.netlify.app` placeholder in `index.html`,
   `sitemap.xml` and `robots.txt` with the real claimed address (canonical,
   `og:url`, `og:image`, structured data, sitemap), then verify.
5. **Enquiry form:** Netlify Forms detects the `project-enquiry` form at
   deploy. In Netlify go to *Forms → Settings → Form notifications* and add
   an email notification to **shayoraji241@gmail.com**. Send a real test
   enquiry and confirm it arrives (check spam) before promoting the site.
6. **SEO:** after launch, add the site to Google Search Console, submit
   `sitemap.xml`, request indexing of the homepage, and test the social
   sharing preview (title, description, logo image) on LinkedIn/Facebook/X.
   Indexing and ranking timing are Google's decision.

## Updating

Updates are requested in plain language through Muse: Raji approves a
preview first, then the approved change is committed here and Netlify
auto-deploys while the live site stays online. Adding a project or review
is adding content (and its media) to `index.html` — never a rebuild from
scratch. No secrets, API keys or passwords belong in this repository.
