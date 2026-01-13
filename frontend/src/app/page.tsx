import Link from "next/link";
import { Suspense } from "react";
import NavigationList from "@/components/NavigationList";
import { Skeleton } from "@/components/Skeleton";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
            📚 BookScope
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Explore millions of books from World of Books
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Browse Categories
              </h2>
              <nav className="space-y-2">
                <Suspense fallback={<Skeleton count={5} />}>
                  <NavigationList />
                </Suspense>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <section className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Welcome to BookScope
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
                  Discover and explore a vast collection of books from World of
                  Books. Navigate through categories, view detailed product
                  information, and find your next great read.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
                  Features
                </h3>
                <ul className="space-y-3 mb-6 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="text-indigo-600 dark:text-indigo-400 mr-3">
                      ✓
                    </span>
                    <span>Browse categories and subcategories</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 dark:text-indigo-400 mr-3">
                      ✓
                    </span>
                    <span>View detailed product information</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 dark:text-indigo-400 mr-3">
                      ✓
                    </span>
                    <span>Read reviews and ratings</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 dark:text-indigo-400 mr-3">
                      ✓
                    </span>
                    <span>Get personalized recommendations</span>
                  </li>
                </ul>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
                  Getting Started
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Select a category from the sidebar to start exploring books.
                  Each category contains subcategories and products that you can
                  browse through.
                </p>

                <div className="mt-8 p-6 bg-indigo-50 dark:bg-gray-700 rounded-lg border-l-4 border-indigo-600">
                  <p className="text-gray-900 dark:text-gray-100">
                    <strong>Tip:</strong> Your browsing history is saved
                    automatically, so you can easily return to previously viewed
                    items.
                  </p>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12 grid grid-cols-2 gap-4">
                <Link
                  href="/about"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                >
                  Contact
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-black text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>
            &copy; 2026 BookScope. Data sourced from{" "}
            <a
              href="https://www.worldofbooks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300"
            >
              World of Books
            </a>
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Ethical scraping and caching respected
          </p>
        </div>
      </footer>
    </main>
  );
}
