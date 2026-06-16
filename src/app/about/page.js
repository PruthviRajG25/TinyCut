import Link from 'next/link';
import { Shield, BarChart3, Link2, Code, Server, Database } from 'lucide-react';

export const metadata = {
  title: 'About - TinyCut',
  description: 'Learn about TinyCut, a premium URL shortening service built with Next.js, Auth.js, and MongoDB.',
};

export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-700 dark:text-slate-300 transition-colors duration-200">
      
      {/* Title block */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          About{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            TinyCut
          </span>
        </h1>
        <p className="max-w-xl mx-auto text-base text-slate-500 dark:text-slate-400">
          TinyCut is a cutting-edge link management and analytics engine built to make digital asset sharing clean, secure, and insightful.
        </p>
      </div>

      {/* Grid of features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-3 shadow-md dark:shadow-xl">
          <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl w-fit">
            <Link2 className="h-5 w-5" />
          </div>
          <h3 className="text-slate-900 dark:text-white font-bold text-lg">Smart Redirections</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            TinyCut translates massive, ugly target destination URLs into small, memorable codes. We guarantee milliseconds-fast routing lookup to direct users to their destination instantly.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-3 shadow-md dark:shadow-xl">
          <div className="p-3 bg-purple-500/10 text-purple-650 dark:text-purple-400 rounded-xl w-fit">
            <BarChart3 className="h-5 w-5" />
          </div>
          <h3 className="text-slate-900 dark:text-white font-bold text-lg">Granular Traffic Analytics</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Integrating with the freeipapi.com service, TinyCut captures visitor metrics (geolocation countries, browser agents, referrers, device breakdown) to draw real-time interactive charts.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-3 shadow-md dark:shadow-xl">
          <div className="p-3 bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-xl w-fit">
            <Shield className="h-5 w-5" />
          </div>
          <h3 className="text-slate-900 dark:text-white font-bold text-lg">Secure Identity Management</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Leveraging Auth.js (NextAuth) JWT session tokens, users can register and login securely. Only the creator of a link can edit or delete it, preventing session hijacking.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-3 shadow-md dark:shadow-xl">
          <div className="p-3 bg-emerald-500/10 text-emerald-650 dark:text-emerald-400 rounded-xl w-fit">
            <Database className="h-5 w-5" />
          </div>
          <h3 className="text-slate-900 dark:text-white font-bold text-lg">MongoDB Persistence</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Utilizing high-performance MongoDB schemas, links and nested analytics logs are persisted reliably, with Mongoose connection pooling ensuring zero database resource leaks.
          </p>
        </div>
      </div>

      {/* Tech Stack section */}
      <div className="border-t border-slate-200 dark:border-slate-900 pt-10 text-center space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Built with Modern Tech Stack</h2>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-550 dark:text-slate-400">
          <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-4 py-2.5 rounded-xl shadow-sm dark:shadow-md">
            <Code className="h-4 w-4 text-indigo-650 dark:text-indigo-400" />
            <span className="font-semibold text-slate-800 dark:text-white">Next.js 15+</span>
          </div>
          <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-4 py-2.5 rounded-xl shadow-sm dark:shadow-md">
            <Server className="h-4 w-4 text-purple-650 dark:text-purple-400" />
            <span className="font-semibold text-slate-800 dark:text-white">Auth.js</span>
          </div>
          <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-4 py-2.5 rounded-xl shadow-sm dark:shadow-md">
            <Database className="h-4 w-4 text-pink-600 dark:text-pink-400" />
            <span className="font-semibold text-slate-800 dark:text-white">MongoDB / Mongoose</span>
          </div>
        </div>
      </div>

      {/* Back to Home CTA */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
        >
          <span>Get Started Now</span>
        </Link>
      </div>
    </main>
  );
}
