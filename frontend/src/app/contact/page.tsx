import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold mt-4 text-gray-900 dark:text-white">
            Contact Us
          </h1>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
              Get in Touch
            </h2>
            <div className="space-y-6 text-gray-700 dark:text-gray-300">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Email
                </h3>
                <p>
                  <a
                    href="mailto:info@bookscope.local"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    info@bookscope.local
                  </a>
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  GitHub
                </h3>
                <p>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    BookScope on GitHub
                  </a>
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Support
                </h3>
                <p>Have questions or found a bug? Open an issue on our GitHub!</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
              FAQ
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Is BookScope free?
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Yes! BookScope is completely free and open-source.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Where does the data come from?
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  All data is sourced from World of Books with ethical scraping
                  practices.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  How often is data updated?
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Data is cached for 24 hours and can be manually refreshed.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Can I use this commercially?
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  BookScope is MIT licensed. See the LICENSE file for details.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="mt-8 bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-600 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Feedback & Suggestions
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            We'd love to hear your feedback! Please open an issue on our GitHub
            repository or contact us via email. Your suggestions help us improve
            BookScope.
          </p>
        </div>
      </div>
    </main>
  );
}
