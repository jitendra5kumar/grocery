"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/format";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", subject: "Product Availability", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const text = [
      `*Website Enquiry — ${siteConfig.name}*`,
      `Name: ${form.name.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      `Topic: ${form.subject}`,
      "",
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    openWhatsApp(text);
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-stone-100 bg-white p-6 shadow-soft sm:p-8">
      <h2 className="font-display text-2xl font-bold text-ink">Send Us a Message</h2>
      <p className="mt-1 text-sm text-stone-500">
        Have a question about a specific South Indian product, bulk order or store timings? Write to us and send directly via WhatsApp.
      </p>

      {sent && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-leaf-50 p-4 text-sm text-leaf-900 ring-1 ring-leaf-200">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-600" />
          <div>
            <p className="font-bold">WhatsApp opened with your message!</p>
            <p className="mt-0.5 text-xs text-leaf-800">
              Press Send in WhatsApp to reach {siteConfig.name} directly at {siteConfig.whatsapp.display}.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="label">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={form.name}
              onChange={update("name")}
              placeholder="e.g. Priya Subramanian"
              className={cn("input", errors.name && "border-red-400 focus:border-red-400 focus:ring-red-100")}
            />
            {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-phone" className="label">
              Phone Number (optional)
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={form.phone}
              onChange={update("phone")}
              placeholder="+91 98XXX XXXXX"
              className="input"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="label">
            Topic
          </label>
          <select id="contact-subject" value={form.subject} onChange={update("subject")} className="input">
            <option>Product Availability</option>
            <option>Place a Grocery Order</option>
            <option>Bulk / Festive Order</option>
            <option>Store Timings &amp; Directions</option>
            <option>Feedback / Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="label">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={form.message}
            onChange={update("message")}
            placeholder="Let us know what products you are looking for or how we can help…"
            className={cn("input", errors.message && "border-red-400 focus:border-red-400 focus:ring-red-100")}
          />
          {errors.message && <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>}
        </div>

        <button type="submit" className="btn-green h-12 w-full text-base sm:w-auto sm:px-8">
          <WhatsAppIcon className="size-5" /> Send via WhatsApp <Send className="size-4" />
        </button>
      </div>
    </form>
  );
}
