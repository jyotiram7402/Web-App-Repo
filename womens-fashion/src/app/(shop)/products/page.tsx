import type { Metadata } from "next";
import { getProducts } from "@/lib/supabase-server";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse our complete collection of women's fashion including dresses, tops, accessories and more at GlamStore.",
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900 md:text-4xl">
            All Products
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Discover our complete collection of women&apos;s fashion
          </p>
          {products.length > 0 && (
            <p className="mt-1 text-sm text-gray-400">
              Showing {products.length} product{products.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-6xl">👗</div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              No products yet
            </h2>
            <p className="text-gray-500">
              Our collection is being curated. Check back soon for amazing finds!
            </p>
          </div>
        )}
      </section>

      <WhatsAppButton />
    </>
  );
}
