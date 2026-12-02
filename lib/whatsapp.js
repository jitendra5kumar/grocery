import { siteConfig } from "@/data/site";
import { formatPrice } from "@/lib/format";

/** Build a wa.me link with an optional pre-filled message */
export const buildWhatsAppUrl = (message = "") => {
  const base = `https://wa.me/${siteConfig.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const generalEnquiryUrl = () =>
  buildWhatsAppUrl(
    `Hello ${siteConfig.name}! I'd like to place a grocery order / make an enquiry.`
  );

export const productEnquiryUrl = (product) =>
  buildWhatsAppUrl(
    `Hello ${siteConfig.name}! I'm interested in "${product.name}" (${product.unit}). Is it available?`
  );

/**
 * Build the WhatsApp order message from cart items and customer details.
 * @param {Array<{name:string, unit:string, price:number, quantity:number}>} items
 * @param {{name?:string, phone?:string, address?:string, landmark?:string, notes?:string, deliveryType?:string}} customer
 */
export const buildOrderMessage = (items, customer = {}) => {
  const lines = [];
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  lines.push(`*New Order — ${siteConfig.name}*`);
  lines.push("");
  lines.push("*Order Items*");
  items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.name} (${item.unit}) × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
    );
  });
  lines.push("");
  lines.push(`Total items: ${totalQty}`);
  lines.push(`*Order Total: ${formatPrice(total)}*`);
  lines.push("");

  const deliveryLabel = customer.deliveryType === "pickup" ? "Store Pickup" : "Home Delivery";
  lines.push("*Customer Details*");
  if (customer.name) lines.push(`Name: ${customer.name}`);
  if (customer.phone) lines.push(`Phone: ${customer.phone}`);
  lines.push(`Order type: ${deliveryLabel}`);
  if (customer.deliveryType !== "pickup") {
    if (customer.address) lines.push(`Address: ${customer.address}`);
    if (customer.landmark) lines.push(`Landmark: ${customer.landmark}`);
  }
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  lines.push("");
  lines.push("Please confirm availability, final amount and delivery time. Thank you!");

  return lines.join("\n");
};

export const openWhatsApp = (message) => {
  if (typeof window === "undefined") return;
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
};
