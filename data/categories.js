/**
 * Product categories. `slug` is used for SEO-friendly URLs: /categories/[slug]
 * `accent` is a Tailwind gradient used behind the category card.
 */
export const categories = [
  {
    id: "rice",
    slug: "rice-rice-products",
    name: "Rice & Rice Products",
    shortName: "Rice",
    description:
      "Everyday and speciality rice varieties for South Indian kitchens, plus rice flour for dosa, appam and snacks.",
    image: "/images/categories/rice.jpg",
    accent: "from-amber-50 to-orange-100",
  },
  {
    id: "spices",
    slug: "spices-masala",
    name: "Spices & Masala",
    shortName: "Spices",
    description:
      "Aromatic whole spices and ready masala powders for sambar, rasam, curries and tempering.",
    image: "/images/categories/spices.jpg",
    accent: "from-red-50 to-orange-100",
  },
  {
    id: "snacks",
    slug: "south-indian-snacks",
    name: "South Indian Snacks",
    shortName: "Snacks",
    description:
      "Crunchy traditional favourites — banana chips, murukku, mixture and more for tea-time.",
    image: "/images/categories/snacks.jpg",
    accent: "from-yellow-50 to-amber-100",
  },
  {
    id: "pickles",
    slug: "pickles-papad",
    name: "Pickles & Papad",
    shortName: "Pickles",
    description:
      "Tangy regional pickles and crisp appalam to complete every South Indian meal.",
    image: "/images/categories/pickles.jpg",
    accent: "from-orange-50 to-red-100",
  },
  {
    id: "pulses",
    slug: "pulses-dals",
    name: "Pulses & Dals",
    shortName: "Dals",
    description:
      "Toor, urad, chana and moong dal — the base of sambar, idli, dosa batter and vadai.",
    image: "/images/categories/pulses.jpg",
    accent: "from-yellow-50 to-lime-100",
  },
  {
    id: "fresh",
    slug: "fruits-vegetables",
    name: "Fruits & Vegetables",
    shortName: "Fresh",
    description:
      "Fresh produce including South Indian staples like curry leaves, drumsticks and coconut.",
    image: "/images/categories/vegetables.jpg",
    accent: "from-green-50 to-emerald-100",
  },
  {
    id: "oils",
    slug: "cooking-oils",
    name: "Cooking Oils",
    shortName: "Oils",
    description:
      "Coconut, gingelly, groundnut and sunflower oils for traditional and everyday cooking.",
    image: "/images/categories/oils.jpg",
    accent: "from-amber-50 to-yellow-100",
  },
  {
    id: "beverages",
    slug: "beverages",
    name: "Beverages",
    shortName: "Beverages",
    description:
      "Filter coffee, tea, ragi malt and traditional sherbets for every time of day.",
    image: "/images/categories/beverages.jpg",
    accent: "from-stone-50 to-amber-100",
  },
  {
    id: "household",
    slug: "household-essentials",
    name: "Household Essentials",
    shortName: "Household",
    description:
      "Cleaning and pooja essentials to keep your home fresh and running smoothly.",
    image: "/images/categories/household.jpg",
    accent: "from-sky-50 to-cyan-100",
  },
  {
    id: "personal-care",
    slug: "personal-care",
    name: "Personal Care",
    shortName: "Personal Care",
    description:
      "Traditional and herbal personal care — hair oils, soaps, shikakai and more.",
    image: "/images/categories/personal-care.jpg",
    accent: "from-emerald-50 to-teal-100",
  },
];

export const getCategoryById = (id) => categories.find((c) => c.id === id);
export const getCategoryBySlug = (slug) => categories.find((c) => c.slug === slug);
