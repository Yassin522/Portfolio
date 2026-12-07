# Prompt: implement the portfolio redesign

Copy everything below the line into Claude Code, opened in the `Portfolio` folder.

---

Redesign my portfolio site to match the static reference in `redesign/index.html`. Treat that file as the source of truth for layout, copy, colors, typography, spacing and images. Open it in a browser first and keep it open to compare against as you go.

## Context

- The app is Create React App with react-bootstrap, react-icons, typewriter-effect and a particles background. The sections live in `src/components/` (Home, About, Experience, Projects, Credentials, Contact, Navbar, Footer). The global styles are in `src/style.css`, `src/App.css` and `src/index.css`.
- `redesign/index.html` is a single static page with inline styles. It was exported from a design tool, so do not paste it in as-is. Rebuild it as clean React components with styles in CSS (CSS modules or one well-organized stylesheet with CSS variables, whichever fits the project better).
- All images and the CV PDF are in `redesign/assets/`. Move what you use into `src/Assets/` (or `public/`) and import them properly. Replace the old `Yassin-Abdulmahdi.pdf` with `Yassin_Abdulmahdi_CV.pdf`.

## Design system to set up first

Define these as CSS custom properties on `:root` and use them everywhere:

- Background `#0B0A0F`, alternate section background `#0E0C13`, cards `#14121A`.
- Text: headings `#F7F5FB`, primary `#F3F0F8`, body `#BDB6CC`, secondary `#A9A2BA`, muted `#8C859D`.
- Accent `#A98BFF`, with a 12% tint (`#A98BFF1F`) for chips and icon tiles and a 22% tint (`#A98BFF38`) for the two soft glows (hero portrait and contact).
- Hairlines `rgba(255,255,255,0.08)`. Button outlines `rgba(255,255,255,0.16)`.
- Fonts from Google Fonts: Space Grotesk (headings, numbers), Inter (body), JetBrains Mono (small uppercase labels, dates, tags), IBM Plex Sans Arabic (the Arabic headline in the media section).
- Radii: 999px pills, 12–16px small tiles, 24–32px cards.
- Content width 1240px, side padding `clamp(20px, 5vw, 56px)`, section padding `clamp(72px, 9vw, 128px) 0`.
- Fluid headings with `clamp()` exactly as in the reference.

## Sections, in order

1. **Nav**: logo mark "YA", name and "AI Engineer" label. Links: About, Experience, Work, Teaching, Media, Credentials, Writing (Medium). Résumé button (downloads the PDF) and a "Hire me" accent pill. Make it sticky with a solid `#0B0A0F` background once scrolled, keep the existing scroll-spy active state, and add a proper mobile menu (hamburger) below 900px.
2. **Hero**: availability pill, headline "I build AI products that ship, not demos." with "ship" in the accent, intro paragraph, CTAs (View selected work, Get in touch, GitHub, LinkedIn icon buttons), the portrait with the floating "Now · Lead AI Engineer at BeSmart.ai" card and the faint grid background. Below: the four proof stats and the "Worked with" row.
3. **01 / About**: copy, quote, graduation photo with caption, and the four skill cards.
4. **02 / Experience**: the four detailed role rows (BeSmart.ai with its three product tiles, ASPU, TruePositive, Rachis), then the three compact rows. Drive this from a data array.
5. **03 / Selected work**: the FluentFlow featured card, then Sketchy, Jigsaw Genius and the Invoice Line-Item RAG card (its "image" is the HTML pipeline diagram, not a picture). Drive this from a data array.
6. **04 / Teaching & community**: the two offset photos and the list with ICPC, ACPC, RBCs Team, Study Corner and Syria Data Science.
7. **05 / In the media**: the TV interview card (with the Arabic headline in IBM Plex Sans Arabic, `dir="rtl"`), the SYNC26 card and the exeedin card. Drive this from a data array so I can add more appearances later.
8. **06 / Credentials**: the violet education card and the certificate list with credential IDs.
9. **07 / Contact**: headline, email link, résumé/LinkedIn/Kaggle buttons, and the form.
10. **Footer**: logo mark, copyright line and social links.

## Behaviour to keep or add

- Keep the existing Web3Forms submit logic, validation, honeypot and error/success states from `src/components/Contact/Contact.js`, restyled to match the new form. The key still comes from `REACT_APP_WEB3FORMS_KEY`.
- Keep smooth scrolling to section anchors and the existing hash redirect behaviour.
- Hover states from the reference: buttons lift 1px, cards lift 4px and brighten their border, nav links brighten. Add a visible focus ring on every interactive element (`0 0 0 4px rgba(169,139,255,0.18)` plus accent border on inputs).
- Add a subtle reveal on scroll using the existing `RevealWrapper`/`useScrollReveal`, and respect `prefers-reduced-motion`.
- Remove the particles background, the typewriter, the 3D tilt portrait and the light/dark theme toggle. The new design is dark only. Uninstall packages that are no longer used.
- Images: `loading="lazy"` below the hero, meaningful `alt` text as in the reference, and `object-position` values copied from the reference so faces stay in frame.

## Responsive

The reference uses `auto-fit` grids and wrapping flex rows, so it already reflows. Check it at 1440, 1024, 768 and 390px wide. At phone width: one column everywhere, the hero portrait sits under the text, experience date columns stack above the role, nothing scrolls horizontally, and tap targets are at least 44px.

## Placeholders I still need to fill

- The TV interview air date shows `[AIR DATE]`, and the "Watch the interview" button has no link yet. Leave clear `TODO` comments for both.
- The Invoice Line-Item RAG card links to my GitHub profile; leave a `TODO` for the repository URL.

## Done means

- `npm start` runs with no console errors or warnings, and `npm run build` succeeds.
- The site matches `redesign/index.html` side by side at desktop width, and works well at 390px.
- Delete styles and components that are no longer used, and keep `redesign/` in the repo as the reference.
- Summarize what you changed and anything you could not match.
