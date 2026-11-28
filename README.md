# Poise Mera Flower Market: website concept

A local, unpublished website concept. **Not an official Poise Mera site.** Nothing has been deployed, and the business has not been contacted.

```
poise-mera-website/
├── index.html                 page structure
├── css/styles.css             all styles and design tokens
├── js/data.js                 ← EDIT THIS: business info, images, collections
├── js/main.js                 rendering and interactions
├── images/placeholders/       21 illustrated placeholders (SVG, about 580 KB total)
├── images/brand/              put the official logo here
├── images/favicon.svg
├── tools/generate-placeholders.py
├── DESIGN-SYSTEM.md
└── README.md
```

## Preview on your Mac
**Option A (quickest):** double-click `index.html` in Finder. It opens in your default browser. Everything works from `file://` because the data is a plain script, not a fetched JSON file.

**Option B (local server, closer to real hosting):** in Terminal, go to the folder and start Python's built-in server:
```bash
cd path/to/poise-mera-website
```
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser. Press `Ctrl+C` in Terminal to stop the server.

Fonts load from Google Fonts, so you need to be online for the intended typography. Offline, the page falls back to Georgia and the system font.

## What is verified vs. placeholder
**Verified from public listings** (sources are noted in `js/data.js`):
- Name "Poise Mera" / "Poise Mera Flower Market" (Facebook page titles)
- Facebook URL: facebook.com/PoiseMeraFlowerMarket
- Sells flowers retail and wholesale in Phnom Penh, with delivery (contact.page directory and a Tripadvisor photo caption)
- Three shops and their addresses: Toul Kork (St. 315), Raintree (St. 110, Daun Penh), Boeung Keng Kang (St. 57 corner St. 294)
- Hours "Mon–Sat 08:00–18:00" come from the directory listings. Other sources disagree (a search summary mentioned 8am–8pm on Tripadvisor and Sunday hours elsewhere), so the site shows them with a **"To confirm"** tag.

## Missing information (needed from Poise Mera)
| Item | Where to add it |
|---|---|
| Official logo file (SVG or PNG) | `images/brand/`, then `business.logo` in `js/data.js` |
| Official brand colours | `--rose` / `--forest` in `css/styles.css` |
| Full phone numbers for all 3 shops (listings show masked numbers only) | `locations[].phone` |
| Confirmed opening hours per shop | `locations[].hours`, then set `needsConfirmation: false` |
| Instagram, Telegram and other social handles | `social[]` |
| Email address and official website (if any) | add to `primaryContact` / `social` |
| Real arrangement names and descriptions (no prices were invented) | `featured[]` |
| Real collection or category list | `collections[]` |
| Business story: history, founding, values, sourcing | About section in `index.html` |
| Exact map pins (the current Google Maps links search by address) | `mapUrl()` in `js/main.js` |

## Image placeholders (all 21 must be replaced)
Every image is an **original vector illustration**, clearly tagged on the page as "Placeholder illustration". No stock photos are presented as Poise Mera products, and none of Poise Mera's photos were downloaded or reused.

| File(s) | Used in |
|---|---|
| `hero-main.svg`, `hero-secondary.svg`, `hero-tertiary.svg` | Hero (`index.html`) |
| `featured-1…4.svg` | Featured (`data.js → featured`) |
| `collection-rose/marigold/lilac/coral/ivory.svg` | Collections (`data.js → collections`) |
| `about.svg` | About (`index.html`) |
| `gallery-1…8.svg` | Gallery (`data.js → gallery`) |

**To replace:** export real photos as WebP (about 1600px on the long edge, quality 75–80), save them in `images/photos/`, update the paths, `alt` text, `w`/`h`, and set `placeholder: false` (this removes the tag). For the hero and About images, edit `index.html` directly and delete the `<figcaption class="ph-tag">`. Use the business's photos only with their permission.

## Code-level checks run
- `node --check` on both JS files: passed
- Every image path in `data.js` exists on disk: passed (0 missing)
- HTML parse: no unclosed or mismatched tags, no duplicate IDs; every local `src`/`href`, `#anchor`, icon `<use>` and `aria-controls` target exists
- Every `<img>` has `alt`, `width` and `height` (prevents layout shift)
- CSS: braces balanced (255/255); no undefined custom properties; no unused classes left
- Breakpoints: 1100px, 899px (mobile nav), 640px (phone) and 900px+ (desktop blur); content is fluid down to 320px
- WCAG contrast: 37 colour pairs computed, all pass AA (body text 13.8:1, muted text 6.8:1, rose button 6.0:1, focus rings at least 4.8:1)
- Reduced motion: every animation is gated behind `prefers-reduced-motion`

**Not done (by request):** no browser was opened and no visual or interactive testing was performed. Use the checklist below.

## Manual testing checklist
**Desktop (1440px and 1024px)**
- [ ] Concept notice shows; × dismisses it; it stays hidden after a reload in the same tab
- [ ] Header turns frosted after scrolling; nav links scroll smoothly to each section; the active link is underlined
- [ ] Hero headline lines stagger in; the three image frames overlap neatly; the round badge rotates
- [ ] The green ribbon scrolls continuously with no gap at the loop point
- [ ] Featured cards are staggered up and down; hover lifts the card and zooms the image
- [ ] Collections: clicking each colour tab changes the panel and section background; the image "blooms" in
- [ ] Gallery: clicking an image opens the lightbox; ← → keys and buttons work; Esc, × and a backdrop click close it; focus returns to the image you clicked
- [ ] Shop cards: the "Open in Google Maps" link opens the correct address in a new tab
- [ ] The "Message us on Facebook" button opens the Facebook page in a new tab
- [ ] Footer: the Facebook icon works; the year is current

**Tablet (768px) and mobile (375px, 320px)**
- [ ] No sideways scrolling of the page at any width
- [ ] The menu button opens the green side panel; tapping a link closes it and scrolls; tapping outside or pressing Esc closes it
- [ ] Hero stacks (text first, then images); buttons are full width on phones
- [ ] Featured cards swipe sideways and snap
- [ ] Gallery shows 2 columns; lightbox buttons sit inside the screen
- [ ] All tap targets feel at least finger-sized (44px)

**Accessibility**
- [ ] Tab through the whole page: the skip link appears first and every control shows a visible focus ring
- [ ] Collections tabs: arrow keys, Home and End move between tabs
- [ ] Turn on macOS *Reduce motion* (System Settings → Accessibility → Display) and reload: there is no motion and all content is visible
- [ ] VoiceOver (Cmd+F5) reads the image alt text, placeholder tags, and "opens in a new tab" on external links
- [ ] Zoom to 200%: nothing overlaps or gets cut off

**Performance**
- [ ] DevTools → Lighthouse (mobile): check Performance, Accessibility and Best Practices
- [ ] Network tab: only Google Fonts load from outside your computer

## Regenerating placeholders
```bash
python3 tools/generate-placeholders.py
```
