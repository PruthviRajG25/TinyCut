import Link from 'next/link';
import { Link2, AlertTriangle, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Link Not Found - TinyCut',
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 relative overflow-hidden transition-colors duration-200">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-6 text-center bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-xl dark:shadow-2xl relative z-10">
        <div className="space-y-2">
          <img
            src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/ab0c1e57515093.59d8c6eb16d19.gif"
            alt="404 Illustration"
            className="mx-auto w-48 h-48 rounded-2xl"
          />
          
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">TinyCut Code Not Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            The short link code you requested does not exist, has expired, or was deleted by its creator. Please check the spelling or verify the code.
          </p>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col space-y-3">
          <Link
            href="/"
            className="w-full bg-indigo-650 hover:bg-indigo-600 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center space-x-2 text-sm shadow-md"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go to Home Page</span>
          </Link>
          
          <Link
            href="/dashboard"
            className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-semibold py-3 rounded-xl transition flex items-center justify-center space-x-2 text-sm"
          >
            <Link2 className="h-4 w-4 text-slate-455 dark:text-slate-400" />
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
