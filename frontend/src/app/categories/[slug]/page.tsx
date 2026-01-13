import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { Skeleton } from "@/components/Skeleton";

interface PageParams {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: PageParams) {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold mt-4 text-gray-900 dark:text-white capitalize">
            {params.slug.replace(/-/g, " ")}
          </h1>
        </div>
      </header>

      {/* Category Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Link
              href={`/categories/${params.slug}`}
              className="px-4 py-2 bg-indigo-600 text-white rounded whitespace-nowrap"
            >
              All
            </Link>
            <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded whitespace-nowrap hover:bg-gray-300 dark:hover:bg-gray-600">
              Sort by Price
            </button>
            <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded whitespace-nowrap hover:bg-gray-300 dark:hover:bg-gray-600">
              Top Rated
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-12">
        <Suspense fallback={<Skeleton count={12} />}>
          <ProductGrid />
        </Suspense>
      </div>
    </main>
  );
}
