import Link from 'next/link';

export const metadata = {
  title: 'FAQ - TinyCut',
  description: 'Frequently Asked Questions about TinyCut, a premium URL shortening service.',
};

export default function FAQ() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-700 dark:text-slate-300 transition-colors duration-200">
      
      {/* Title block */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Frequently Asked Questions{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            TinyCut
          </span>
        </h1>
        <p className="max-w-xl mx-auto text-base text-slate-500 dark:text-slate-400">
          Answers to common questions about using TinyCut, your premium URL shortener.
        </p>
      </div>

      {/* FAQ list */}
      <ul className="space-y-6 text-slate-600 dark:text-slate-400">
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">1. What is TinyCut?</h2>
          <p className="text-sm leading-relaxed">TinyCut is a URL shortening service that lets you turn long, complex links into short, shareable ones with analytics and tracking features.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">2. Why should I use a URL shortener?</h2>
          <p className="text-sm leading-relaxed">Short links are easier to share, look cleaner, and can be customized. They also allow you to track performance and engagement.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3. Is TinyCut free?</h2>
          <p className="text-sm leading-relaxed">Yes, TinyCut offers a free plan with basic link shortening.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">4. Can I customize my short links?</h2>
          <p className="text-sm leading-relaxed">Absolutely! Authed users can create branded links with custom slugs to make them more recognizable and trustworthy.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">5. Does TinyCut provide analytics?</h2>
          <p className="text-sm leading-relaxed">Yes. You can track clicks, geographic data, referral sources, and device types to understand how your links are performing.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">6. How secure is TinyCut?</h2>
          <p className="text-sm leading-relaxed">We actively monitor for malicious activity and ensure your data is handled responsibly. Links flagged for abuse may be disabled to protect users.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">7. How do I get started?</h2>
          <p className="text-sm leading-relaxed">Sign up for an account, paste your long URL into the dashboard, and generate your first short link instantly.</p>
        </li>
      </ul>

      {/* Back to Home CTA */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
        >
          <span>Go Back Home</span>
        </Link>
      </div>
    </main>
  );
}
