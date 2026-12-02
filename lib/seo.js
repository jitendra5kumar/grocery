import { siteConfig } from "@/data/site";
import { PRICES_ARE_SAMPLE } from "@/data/products";
import { getCategoryById } from "@/data/categories";

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();

/** LocalBusiness (GroceryStore) structured data — only verified facts */
export const localBusinessSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": absoluteUrl("/#store"),
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone.tel,
    image: absoluteUrl("/images/hero/hero.jpg"),
    priceRange: "₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.social.googleReviews,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.value,
      reviewCount: siteConfig.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
  };

  // Only publish opening hours once they've been verified
  if (siteConfig.hours.verified && siteConfig.hours.opens) {
    schema.openingHoursSpecification = [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
      },
    ];
  }
  return schema;
};

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${absoluteUrl("/products")}?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});

/**
 * Product structured data. Offer/price details are only included when the
 * catalogue contains real prices (PRICES_ARE_SAMPLE === false), so we never
 * publish placeholder prices to search engines.
 */
export const productSchema = (product) => {
  const category = getCategoryById(product.category);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteUrl(product.image),
    sku: product.id,
    category: category?.name,
    url: absoluteUrl(`/products/${product.slug}`),
  };
  if (!PRICES_ARE_SAMPLE) {
    schema.offers = {
      "@type": "Offer",
      priceCurrency: siteConfig.currency,
      price: product.price,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: siteConfig.name },
      url: absoluteUrl(`/products/${product.slug}`),
    };
  }
  return schema;
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.href),
  })),
});
