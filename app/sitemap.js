import { siteConfig } from "@/data/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export default function sitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = ["/", "/products", "/categories", "/about", "/contact", "/image-credits"].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/products" ? "daily" : "monthly",
    priority: route === "/" ? 1.0 : route === "/products" ? 0.9 : 0.7,
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${base}/categories/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
