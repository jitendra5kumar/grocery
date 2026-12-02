import { products } from "@/data/products";
import { categories, getCategoryById } from "@/data/categories";

export const getAllProducts = () => products;

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getProductsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);

export const getProductsByTag = (tag, limit) => {
  const list = products
    .filter((p) => p.tags?.includes(tag))
    .sort((a, b) => b.popularity - a.popularity);
  return limit ? list.slice(0, limit) : list;
};

export const getRelatedProducts = (product, limit = 4) => {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products
    .filter((p) => p.category !== product.category && p.id !== product.id)
    .filter((p) => p.tags?.some((t) => product.tags?.includes(t)))
    .sort((a, b) => b.popularity - a.popularity);
  return [...sameCategory, ...others].slice(0, limit);
};

export const getCategoryProductCount = (categoryId) =>
  products.filter((p) => p.category === categoryId).length;

export const SORT_OPTIONS = [
  { value: "popularity", label: "Popularity" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount", label: "Biggest Discount" },
  { value: "name", label: "Name: A to Z" },
];

/**
 * Filter + sort products.
 * @param {{ query?: string, category?: string, sort?: string, inStockOnly?: boolean }} options
 */
export const filterProducts = ({ query = "", category = "all", sort = "popularity", inStockOnly = false } = {}) => {
  const q = query.trim().toLowerCase();
  let list = products.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (inStockOnly && !p.inStock) return false;
    if (!q) return true;
    const cat = getCategoryById(p.category);
    const haystack = [p.name, p.description, p.unit, cat?.name, ...(p.highlights || [])]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });

  const byDiscount = (p) => (p.mrp - p.price) / p.mrp;
  const sorters = {
    popularity: (a, b) => b.popularity - a.popularity,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    discount: (a, b) => byDiscount(b) - byDiscount(a),
    name: (a, b) => a.name.localeCompare(b.name),
  };
  list = [...list].sort(sorters[sort] || sorters.popularity);
  // Always show in-stock items before out-of-stock ones
  return list.sort((a, b) => Number(b.inStock) - Number(a.inStock));
};

export { categories };
