"use client";

import useSWR from "swr";
import Link from "next/link";
import { fetcher } from "@/lib/fetcher";
import { Skeleton } from "./Skeleton";

interface Navigation {
  id: number;
  title: string;
  slug: string;
}

export default function NavigationList() {
  const { data, error, isLoading } = useSWR<Navigation[]>(
    `${process.env.NEXT_PUBLIC_API_URL}/navigations`,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  if (error)
    return (
      <div className="text-red-600 dark:text-red-400 p-4 bg-red-50 dark:bg-red-900/20 rounded">
        Failed to load categories
      </div>
    );

  if (isLoading) return <Skeleton count={5} />;

  return (
    <ul className="space-y-2">
      {data?.map((nav) => (
        <li key={nav.id}>
          <Link
            href={`/categories/${nav.slug}`}
            className="block px-4 py-2 rounded hover:bg-indigo-100 dark:hover:bg-gray-700 transition-colors text-indigo-600 dark:text-indigo-400 font-medium"
          >
            {nav.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
