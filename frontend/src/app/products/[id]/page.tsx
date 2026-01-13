import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { Skeleton } from "@/components/Skeleton";

interface PageParams {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: PageParams) {
  const productId = parseInt(params.id);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold mt-4 text-gray-900 dark:text-white">
            Product Details
          </h1>
        </div>
      </header>

      {/* Product Detail Content */}
      <div className="container mx-auto px-4 py-12">
        <Suspense fallback={<Skeleton count={5} />}>
          <ProductDetailContent productId={productId} />
        </Suspense>
      </div>
    </main>
  );
}

function ProductDetailContent({ productId }: { productId: number }) {
  // Product detail component would be implemented here with SWR
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
      <p className="text-gray-600 dark:text-gray-300">
        Product details are loading. Check back soon!
      </p>
    </div>
  );
}
