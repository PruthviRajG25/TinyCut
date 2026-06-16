import Link from 'next/link';
import { Link2, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-400 py-12 mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-extrabold text-xl tracking-tight">
              <Link2 className="h-6 w-6" />
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">TinyCut</span>
            </div>
            <p className="text-sm">
              Making your links shorter, smarter, and infinitely shareable with live traffic analytics.
            </p>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-sm tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-indigo-600 dark:hover:text-white transition">Features</Link></li>
              <li><Link href="/dashboard" className="hover:text-indigo-600 dark:hover:text-white transition">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-sm tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-indigo-600 dark:hover:text-white transition">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-indigo-600 dark:hover:text-white transition">FAQ</Link></li>
              <li><Link href="/terms" className="hover:text-indigo-600 dark:hover:text-white transition">Terms and conditions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-sm tracking-wider uppercase mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/PruthviRajG25/TinyCut.git" className="hover:text-indigo-600 dark:hover:text-white transition" aria-label="GitHub">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition" aria-label="Twitter">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition" aria-label="Website"><Globe className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-900 mt-8 pt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          <p>&copy; {new Date().getFullYear()} TinyCut URL Shortener. Built with ❤️ for users.</p>
        </div>
      </div>
    </footer>
  );
}
