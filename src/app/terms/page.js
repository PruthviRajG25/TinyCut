import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions - TinyCut',
  description: 'Read the Terms & Conditions for using TinyCut, a premium URL shortening service.',
};

export default function Terms() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-700 dark:text-slate-300 transition-colors duration-200">
      
      {/* Title block */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Terms & Conditions{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-505 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            TinyCut
          </span>
        </h1>
        <p className="max-w-xl mx-auto text-base text-slate-500 dark:text-slate-400">
          Please read these Terms & Conditions carefully before using TinyCut. By accessing or using our service, you agree to be bound by these terms.
        </p>
      </div>

      {/* Terms list */}
      <ul className="space-y-6 text-slate-605 dark:text-slate-400">
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">1. Acceptance of Terms</h2>
          <p className="text-sm leading-relaxed">By using TinyCut, you agree to comply with and be legally bound by these Terms & Conditions.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">2. User Responsibilities</h2>
          <p className="text-sm leading-relaxed">You agree not to use TinyCut for malicious, illegal, or harmful purposes, including but not limited to spam, phishing, or distributing malware.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3. Privacy & Data</h2>
          <p className="text-sm leading-relaxed">TinyCut respects your privacy. We collect and store data only as necessary to provide analytics and improve our service.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">4. Service Availability</h2>
          <p className="text-sm leading-relaxed">We strive to keep TinyCut available at all times, but we do not guarantee uninterrupted service and may suspend or terminate accounts at our discretion.</p>
        </li>
        <li className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">5. Changes to Terms</h2>
          <p className="text-sm leading-relaxed">We reserve the right to update these Terms & Conditions at any time. Continued use of TinyCut after changes constitutes acceptance of the new terms.</p>
        </li>
      </ul>

      {/* Back to Home CTA */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-650 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
        >
          <span>Get Started Now</span>
        </Link>
      </div>
    </main>
  );
}
