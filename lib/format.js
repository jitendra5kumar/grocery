const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format a number as Indian Rupees, e.g. 1299 → "₹1,299" */
export const formatPrice = (amount) => inrFormatter.format(Number(amount) || 0);

/** Percentage discount between MRP and selling price */
export const discountPercent = (mrp, price) => {
  if (!mrp || !price || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
};

export const cn = (...classes) => classes.filter(Boolean).join(" ");
