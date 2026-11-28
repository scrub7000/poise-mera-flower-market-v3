/* =====================================================================
   POISE MERA — EDITABLE BUSINESS DATA
   ---------------------------------------------------------------------
   Edit this file to update the website. No build step needed.

   Rules used when filling this in:
   • Only information found in public listings is entered as fact.
     Each fact has a `source` note so it can be re-checked.
   • Anything not verified is `null` (hidden on the site) or marked
     `placeholder: true` / `needsConfirmation: true` (shown with a tag).
   • NO prices, products, opening hours or claims have been invented.

   This is loaded as a plain <script> (not JSON + fetch) so the site
   also works when opened straight from Finder (file://).
   ===================================================================== */

window.POISE_DATA = {
  business: {
    name: "Poise Mera",
    fullName: "Poise Mera Flower Market",       // Facebook page title
    city: "Phnom Penh, Cambodia",
    services: ["Retail", "Wholesale", "Delivery"], // contact.page listings: "Flowers & Plants - Delivery, Retail & Wholesale"
    // Logo: put the official file at images/brand/logo.svg (or .png) and set the path here.
    // While null, the name is shown as plain text (we did NOT redesign the logo).
    logo: null,
    sources: [
      "facebook.com/PoiseMeraFlowerMarket (page title only was accessible)",
      "kh59081.contact.page, kh79637-…-raintree.contact.page, kh79636-…-boueng-keng-kang.contact.page",
      "Tripadvisor photo caption: retail and wholesale flowers in Phnom Penh"
    ]
  },

  social: [
    // Verified URL (page exists with title "Poise Mera | Phnom Penh").
    { label: "Facebook", url: "https://www.facebook.com/PoiseMeraFlowerMarket/", icon: "facebook" },
    // Not verified — add the real handle, then remove `null`.
    { label: "Instagram", url: null, icon: "instagram" },
    { label: "Telegram", url: null, icon: "telegram" }
  ],

  // Primary call to action. Facebook is the only verified channel.
  primaryContact: {
    label: "Message us on Facebook",
    url: "https://www.facebook.com/PoiseMeraFlowerMarket/"
  },

  hoursNote:
    "Hours shown are from third-party directory listings and other sources disagree. Please confirm with the shop before visiting.",

  locations: [
    {
      id: "toul-kork",
      name: "Toul Kork",
      address: "No. 22-23, St. 315, TK Avenue, Sangkat Boeung Kak I, Khan Toul Kork, 12151 Phnom Penh, Cambodia",
      phone: null,                 // Public listing shows a masked number "+855 12 889 •••" — full number needed
      hours: "Mon–Sat 08:00–18:00",
      needsConfirmation: true,
      source: "kh59081.contact.page",
      colour: "rose"
    },
    {
      id: "raintree",
      name: "Raintree",
      address: "No. 299, Preah Ang Duong (St. 110), Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh, Cambodia",
      phone: null,                 // Masked on listing: "+855 77 355 •••"
      hours: "Mon–Sat 08:00–18:00",
      needsConfirmation: true,
      source: "kh79637-poise-mera-flower-shop-raintree.contact.page",
      colour: "marigold"
    },
    {
      id: "bkk",
      name: "Boeung Keng Kang",
      address: "No. 23, St. 57, Corner of St. 294, Sangkat Boeung Keng Kang I, Khan Chamkar Morn, Phnom Penh, Cambodia",
      phone: null,                 // Masked on listing: "+855 12 355 •••"
      hours: "Mon–Sat 08:00–18:00",
      needsConfirmation: true,
      source: "kh79636-poise-mera-flower-shop-boueng-keng-kang.contact.page",
      colour: "lilac"
    }
  ],

  /* ---------------------------------------------------------------
     FEATURED — design CONCEPTS, not real products. No prices.
     Replace `image` with a real Poise Mera photo, set the real name,
     and set placeholder:false once confirmed by the business.
     --------------------------------------------------------------- */
  featured: [
    { title: "Hand-tied bouquet", note: "Concept slot — real arrangement to be supplied", image: "images/placeholders/featured-1.svg", alt: "Illustrated placeholder of a pink and ivory bouquet", colour: "rose", placeholder: true },
    { title: "Sunlit table arrangement", note: "Concept slot — real arrangement to be supplied", image: "images/placeholders/featured-2.svg", alt: "Illustrated placeholder of orange and cream flowers", colour: "marigold", placeholder: true },
    { title: "Soft lilac gift", note: "Concept slot — real arrangement to be supplied", image: "images/placeholders/featured-3.svg", alt: "Illustrated placeholder of lilac and pink flowers", colour: "lilac", placeholder: true },
    { title: "Ivory celebration", note: "Concept slot — real arrangement to be supplied", image: "images/placeholders/featured-4.svg", alt: "Illustrated placeholder of ivory and blush flowers", colour: "ivory", placeholder: true }
  ],

  /* ---------------------------------------------------------------
     COLLECTIONS — organised by colour story (a design device).
     Descriptions are mood copy only and make no product claims.
     --------------------------------------------------------------- */
  collections: [
    { id: "rose", name: "Rose & Blush", mood: "Romantic pinks, from deep raspberry to the palest blush.", image: "images/placeholders/collection-rose.svg", alt: "Illustrated placeholder of pink blooms", placeholder: true },
    { id: "marigold", name: "Marigold Sun", mood: "Warm golds and saffron tones with the glow of late afternoon.", image: "images/placeholders/collection-marigold.svg", alt: "Illustrated placeholder of golden blooms", placeholder: true },
    { id: "lilac", name: "Lilac Hour", mood: "Cool violets and lavender, calm and quietly elegant.", image: "images/placeholders/collection-lilac.svg", alt: "Illustrated placeholder of lilac blooms", placeholder: true },
    { id: "coral", name: "Coral Market", mood: "Bright coral and peach, bold and full of energy.", image: "images/placeholders/collection-coral.svg", alt: "Illustrated placeholder of coral blooms", placeholder: true },
    { id: "ivory", name: "Ivory & Green", mood: "Creams, whites and fresh foliage for timeless moments.", image: "images/placeholders/collection-ivory.svg", alt: "Illustrated placeholder of ivory blooms", placeholder: true }
  ],

  gallery: [
    { image: "images/placeholders/gallery-1.svg", alt: "Illustrated placeholder: coral bouquet", w: 800, h: 1100, placeholder: true },
    { image: "images/placeholders/gallery-2.svg", alt: "Illustrated placeholder: lilac blooms", w: 800, h: 600, placeholder: true },
    { image: "images/placeholders/gallery-3.svg", alt: "Illustrated placeholder: pink roses", w: 800, h: 800, placeholder: true },
    { image: "images/placeholders/gallery-4.svg", alt: "Illustrated placeholder: blooms on deep green", w: 800, h: 1100, placeholder: true },
    { image: "images/placeholders/gallery-5.svg", alt: "Illustrated placeholder: golden blooms", w: 800, h: 800, placeholder: true },
    { image: "images/placeholders/gallery-6.svg", alt: "Illustrated placeholder: ivory blooms", w: 800, h: 600, placeholder: true },
    { image: "images/placeholders/gallery-7.svg", alt: "Illustrated placeholder: rose bouquet", w: 800, h: 1100, placeholder: true },
    { image: "images/placeholders/gallery-8.svg", alt: "Illustrated placeholder: coral and gold blooms", w: 800, h: 800, placeholder: true }
  ]
};
