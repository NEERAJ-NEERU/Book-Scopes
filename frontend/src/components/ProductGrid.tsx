"use client";

import useSWR from "swr";
import Link from "next/link";
import { fetcher } from "@/lib/fetcher";
import { Skeleton } from "./Skeleton";
import Image from "next/image";
import { useState } from "react";

interface Product {
  id: number;
  title: string;
  price: string;
  currency: string;
  imageUrl: string;
  sourceUrl: string;
  sourceId: string;
}

interface ProductGridProps {
  categoryId?: number;
  limit?: number;
  page?: number;
}

export function ProductGrid({
  categoryId,
  limit = 12,
  page = 1,
}: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(page);

  const queryParams = new URLSearchParams();
  if (categoryId) queryParams.append("categoryId", categoryId.toString());
  queryParams.append("limit", limit.toString());
  queryParams.append("page", currentPage.toString());

  const { data, error, isLoading } = useSWR<{
    products: Product[];
    total: number;
    page: number;
    limit: number;
  }>(
    `${process.env.NEXT_PUBLIC_API_URL}/products?${queryParams}`,
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  if (error)
    return (
      <div className="text-red-600 dark:text-red-400 p-4 bg-red-50 dark:bg-red-900/20 rounded">
        Failed to load products
      </div>
    );

  if (isLoading)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <Skeleton count={3} />
          </div>
        ))}
      </div>
    );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {data?.products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full flex flex-col">
              {/* Image Container */}
              <div className="bg-gray-100 dark:bg-gray-700 h-48 relative overflow-hidden">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {product.title}
                </h3>

                <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-3">
                  {product.currency} {product.price}
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  ID: {product.sourceId}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {data && data.total > limit && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700"
          >
            Previous
          </button>

          <span className="text-gray-600 dark:text-gray-300">
            Page {currentPage} of{" "}
            {Math.ceil((data?.total || 0) / limit)}
          </span>

          <button
            onClick={() =>
              setCurrentPage(
                Math.min(
                  Math.ceil((data?.total || 0) / limit),
                  currentPage + 1
                )
              )
            }
            disabled={
              currentPage === Math.ceil((data?.total || 0) / limit)
            }
            className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
