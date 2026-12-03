# SPEC: Hobby Website

## 1. Purpose and audience
A friendly, anonymous single-page website that shows off the owner's hobbies. It is made for friends and family, so the tone is casual and warm. Visitors should be able to scroll through, see what the hobbies are, look at highlights, and pick up tips and favourites.

## 2. Hard rules (privacy and content)
These apply to every part of the site and are checked in the acceptance list (section 7).

- **No personal data:** no real names, photos, addresses, phone numbers, email addresses or any other personal data. The owner appears only under a nickname, which is a placeholder until they choose one.
- **No contact methods:** no contact form, no email address, no social media links.
- **No tracking or ads:** no analytics, trackers, ads, embeds or third-party scripts, fonts or stylesheets. The site makes no external requests.
- **No copyrighted images:** no anime screenshots, official artwork or logos. Anime is covered with text only. All visuals are original CSS, inline SVG or emoji.
- **Relative paths:** all links and images use relative paths (project rule in `CLAUDE.md`).

## 3. Content
The site is a single scrolling page, `index.html`, with these parts in order.

1. **Header and navigation:** nickname placeholder and a menu linking to each section.
2. **Hero:** the nickname placeholder, a one-line tagline and a short welcome.
3. **Hobby sections:** one section per hobby. Each has:
   - a short description of the hobby and why the owner likes it,
   - 2–3 project or highlight cards (text only, placeholder copy to be replaced by the owner),
   - a few tips.

   The hobbies are:
   - **Crocheting**
   - **Anime**
   - **Creative** (drawing, music, writing and similar)
   - **Food and Collecting**
4. **Favourites list:** a list of favourite items, each tagged with its hobby (anime titles as plain text, crochet patterns, recipes, collection items).
5. **Footer:** a short note that this is a personal hobby page.

## 4. Design
- **Mood:** playful and colourful, with bold headings and friendly, rounded shapes.
- **Colours:** bright, saturated palette (for example coral, sunny yellow, teal and purple) defined as CSS custom properties. Each hobby has its own accent colour, used consistently on its section, cards and filter button.
- **Themes:** a light theme and a dark theme, both with accessible text contrast.
- **Typography:** system font stack only, with heavy weights for headings.
- **Components:** rounded cards, pill-shaped filter buttons, playful hover effects, and decorative shapes made with CSS or inline SVG.
- **Responsive:** mobile-first layout that works from small phones to wide desktops.
- **Accessibility:** visible focus states, semantic landmarks, alt text or `aria-hidden` on decorative graphics, and `prefers-reduced-motion` respected.

## 5. Interactivity (plain JavaScript)
- **Mobile menu:** a hamburger button that opens and closes the navigation on small screens. It works with the keyboard and updates `aria-expanded`.
- **Filter and search:** filter buttons (All, Crocheting, Anime, Creative, Food and Collecting) and a text search box. They show or hide project cards and favourites using `data-hobby` and `data-tags` attributes, and show a friendly "nothing found" message when no items match.
- **Dark mode toggle:** a button that switches themes, remembers the choice in `localStorage`, and starts from `prefers-color-scheme` on the first visit.
- **Without JavaScript:** the page stays fully readable, with all content visible. The filter, search, theme toggle and hamburger menu controls simply do nothing, so they are hidden or disabled when JavaScript is off.

## 6. Technical approach
- **Stack:** plain HTML, CSS and JavaScript. No frameworks, no build tools, no package manager.
- **Files, all in the repository root:**
  - `index.html`: the start page and all content
  - `style.css`: all styling, including both themes
  - `script.js`: menu, filter/search and theme toggle
- **Markup:** semantic HTML (`header`, `nav`, `main`, `section`, `footer`) and one `h1`.
- **Navigation:** in-page anchor links with CSS smooth scrolling.
- **Hosting:** GitHub Pages, since the repository is `FA.github.io`. `index.html` in the root is served as the start page.
- **Browser support:** current versions of the major browsers.

## 7. Acceptance checklist
- [ ] No real names, photos, addresses, email addresses or other personal data anywhere in the files.
- [ ] No external URLs, scripts, fonts, stylesheets or embeds. All links and images are relative.
- [ ] No images other than original CSS, SVG or emoji art.
- [ ] Layout is correct at phone width and desktop width.
- [ ] Light and dark themes both look right and the choice is remembered.
- [ ] Filter buttons and search work, including the empty-result message.
- [ ] Mobile menu opens and closes, and the whole page is usable with the keyboard only.
- [ ] Page is readable with JavaScript disabled.

## 8. Out of scope
Blog engine or CMS, backend or database, comments, analytics, newsletter, contact form or any other way to reach the owner.

## 9. Placeholders for the owner to fill in later
- Nickname and tagline
- Real descriptions for each hobby
- Real project or highlight text
- Real favourites and tips
