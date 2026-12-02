/**
 * Central business configuration for Anil Super Shopee.
 * Update values here and they propagate across the whole site (navbar, footer,
 * contact page, WhatsApp links, SEO metadata and structured data).
 */
export const siteConfig = {
  name: "Anil Super Shopee",
  shortName: "Anil Super Shopee",
  tagline: "South Indian Grocery & Supermarket",
  description:
    "Anil Super Shopee is a South Indian grocery store in Mohammadpur, R.K. Puram, New Delhi. Shop authentic South Indian groceries, spices, snacks, pickles, dals, cooking oils and everyday household essentials — order easily on WhatsApp.",
  // Replace with the production domain before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.anilsupershopee.com",
  locale: "en_IN",
  currency: "INR",

  phone: {
    display: "+91 95824 32355",
    tel: "+919582432355",
  },
  whatsapp: {
    number: "919582432355", // international format, no "+" — used by wa.me
    display: "+91 95824 32355",
  },

  address: {
    street: "Mohammadpur, Rama Krishna Puram",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110066",
    country: "IN",
    countryName: "India",
    full: "Mohammadpur, Rama Krishna Puram, New Delhi, Delhi 110066, India",
  },

  geo: {
    // Approximate coordinates for Mohammadpur, R.K. Puram. Replace with the exact
    // store pin from Google Business Profile for precise map placement.
    latitude: 28.5697,
    longitude: 77.1806,
  },

  maps: {
    query: "Anil Super Shopee, Mohammadpur, R.K. Puram, New Delhi 110066",
  },

  rating: {
    value: 4.3,
    count: 591,
    source: "Google",
  },

  /**
   * Business hours.
   * Only the closing time (11:00 PM daily) is currently known. Set `verified`
   * to true and fill `opens` once the actual opening time is confirmed — this
   * also enables `openingHoursSpecification` in the LocalBusiness schema.
   */
  hours: {
    verified: false,
    days: "Open all 7 days",
    opens: null, // e.g. "08:00"
    closes: "23:00",
    closesDisplay: "11:00 PM",
    note: "Please call ahead to confirm today's timings.",
  },

  social: {
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=Anil+Super+Shopee+Mohammadpur+R+K+Puram+New+Delhi",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
