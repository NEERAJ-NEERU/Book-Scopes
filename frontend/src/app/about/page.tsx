import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold mt-4 text-gray-900 dark:text-white">
            About BookScope
          </h1>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            What is BookScope?
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            BookScope is a modern product data explorer that allows you to
            discover and browse millions of books from World of Books. We provide
            a seamless, responsive experience for exploring books across multiple
            categories and discovering new titles.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Features
          </h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-6">
            <li className="flex items-start">
              <span className="text-indigo-600 dark:text-indigo-400 mr-3">✓</span>
              <span>Browse extensive collection of books and products</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 dark:text-indigo-400 mr-3">✓</span>
              <span>Detailed product information and reviews</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 dark:text-indigo-400 mr-3">✓</span>
              <span>Responsive design for all devices</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 dark:text-indigo-400 mr-3">✓</span>
              <span>Fast, cached data for optimal performance</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 dark:text-indigo-400 mr-3">✓</span>
              <span>Accessible to all users with WCAG AA compliance</span>
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Data Source
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            All product data is sourced from{" "}
            <a
              href="https://www.worldofbooks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              World of Books
            </a>
            . We respect their robots.txt and terms of service, implementing
            ethical scraping with rate limiting and caching to minimize impact
            on their infrastructure.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Technology
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-6 text-gray-700 dark:text-gray-300">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
              <h3 className="font-semibold mb-2">Frontend</h3>
              <ul className="text-sm space-y-1">
                <li>• Next.js 15</li>
                <li>• React 19</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
              </ul>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
              <h3 className="font-semibold mb-2">Backend</h3>
              <ul className="text-sm space-y-1">
                <li>• NestJS</li>
                <li>• PostgreSQL</li>
                <li>• TypeORM</li>
                <li>• Crawlee + Playwright</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Open Source
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            BookScope is an open-source project. You can find the source code on{" "}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              GitHub
            </a>
            . We welcome contributions and feedback!
          </p>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-600 p-6 rounded">
            <p className="text-gray-900 dark:text-gray-100">
              <strong>Privacy Notice:</strong> We do not collect personal data.
              Your browsing history is stored locally in your browser and never
              transmitted to external servers unless you explicitly sync it.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
