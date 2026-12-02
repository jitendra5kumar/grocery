import Link from "next/link";
import { ArrowLeft, ShoppingBasket } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid size-20 place-items-center rounded-3xl bg-brand-50 text-brand-500 shadow-soft">
        <ShoppingBasket className="size-10" />
      </span>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-brand-600">404 · Page Not Found</p>
      <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">We couldn&apos;t find that aisle</h1>
      <p className="mt-3 max-w-md text-sm text-stone-600">
        The page or product you&apos;re looking for may have moved. Head back to our store to browse all groceries.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <Link href="/products" className="btn-outline">
          Browse Products
        </Link>
      </div>
    </section>
  );
}
