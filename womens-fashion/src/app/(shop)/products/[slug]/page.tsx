import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProductBySlug, getProducts } from "@/lib/supabase-server";
import ProductImageGallery from "@/components/ProductImageGallery";
import ProductDetails from "@/components/ProductDetails";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description?.slice(0, 160) || `Shop ${product.name} at GlamStore`,
    openGraph: {
      title: product.name,
      description: product.description?.slice(0, 160),
      images: product.images?.[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Fetch related products from same category
  const relatedProducts = product.category_id
    ? (
        await getProducts({ categoryId: product.category_id, limit: 5 })
      ).filter((p) => p.id !== product.id).slice(0, 4)
    : [];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-1 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-pink-600">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4" />
          </li>
          <li>
            <Link href="/products" className="hover:text-pink-600">
              Products
            </Link>
          </li>
          {product.category && (
            <>
              <li>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  href={`/categories/${product.category.slug}`}
                  className="hover:text-pink-600"
                >
                  {product.category.name}
                </Link>
              </li>
            </>
          )}
          <li>
            <ChevronRight className="h-4 w-4" />
          </li>
          <li className="truncate font-medium text-gray-900">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left - Image Gallery */}
          <ProductImageGallery
            images={product.images || []}
            productName={product.name}
          />

          {/* Right - Product Details */}
          <ProductDetails product={product} />
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-100 bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-[family-name:var(--font-heading)] text-2xl font-bold text-gray-900">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      <WhatsAppButton />
    </>
  );
}
