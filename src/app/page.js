'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Link2, Sparkles, Shield, BarChart3, ArrowRight, Copy, Check, ExternalLink } from 'lucide-react';

export default function Home() {
  const { data: session } = useSession();
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShortUrl('');

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl, customCode, title }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      const domain = window.location.origin;
      setShortUrl(`${domain}/${data.shortCode}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        {/* Sparkle Badge */}
        <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/35 px-4 py-1.5 rounded-full text-indigo-600 dark:text-indigo-300 text-xs font-semibold tracking-wide animate-bounce">
          <Sparkles className="h-4 w-4" />
          <span>Now with Geolocation Traffic Analytics</span>
        </div>

        {/* Hero Headline */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Shorten Links. <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Track Traffic.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 font-medium">
            TinyCut is a state-of-the-art URL shortener designed to build premium, clean, and shareable links with live visitor analytics and country-level geolocation tracking.
          </p>
        </div>

        {/* Interactive Shortener Form */}
        <div className="max-w-2xl mx-auto bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-xl dark:shadow-2xl space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white text-left">Try it now</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1 text-left">
              <label htmlFor="url" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Destination URL</label>
              <input
                id="url"
                type="url"
                required
                placeholder="https://example.com/very-long-link-to-shorten"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 text-left">
                <label htmlFor="title" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Link Title (Optional)</label>
                <input
                  id="title"
                  type="text"
                  placeholder="My awesome link"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
                />
              </div>

              <div className="space-y-1 text-left">
                <label htmlFor="custom" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Custom Code (Optional)</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-slate-400 dark:text-slate-650 text-xs select-none">/</span>
                  <input
                    id="custom"
                    type="text"
                    placeholder="my-custom-code"
                    value={customCode}
                    onChange={(e) => setCustomCode(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-6 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-650 hover:from-indigo-650 hover:to-purple-700 disabled:from-indigo-500/50 disabled:to-purple-655/50 text-white font-semibold py-3 rounded-xl cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition transform flex items-center justify-center space-x-2 text-sm"
            >
              {loading ? (
                <span>Shortening...</span>
              ) : (
                <>
                  <span>Shorten URL</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Form Feedback */}
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-650 dark:text-rose-455 rounded-xl text-xs text-left">
              {error}
            </div>
          )}

          {shortUrl && (
            <div className="p-4 bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-550/20 text-emerald-650 dark:text-emerald-400 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left animate-fadeIn">
              <div className="space-y-1">
                <p className="text-xs text-emerald-600 dark:text-emerald-500/80 font-bold uppercase tracking-wider">Short URL Ready!</p>
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 font-semibold break-all text-sm flex items-center space-x-1 transition"
                >
                  <span>{shortUrl}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
              <button
                onClick={copyToClipboard}
                className="self-start sm:self-center bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-555/20 px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer text-emerald-600 dark:text-emerald-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Call to Actions / Next Steps for Guests */}
        {!session && (
          <div className="p-6 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 rounded-3xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-md">
            <div>
              <h3 className="text-slate-900 dark:text-white font-bold text-sm">Want to track visitor traffic analytics?</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sign up for an account to save your links, edit targets, delete links, and view detailed geo-analytics.</p>
            </div>
            <Link
              href="/register"
              className="bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold px-4 py-2.5 rounded-xl shrink-0 transition"
            >
              Create Free Account
            </Link>
          </div>
        )}

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
          <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 p-6 rounded-2xl text-left space-y-3 shadow-md">
            <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl w-fit">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-slate-900 dark:text-white font-bold text-base">NextAuth Integration</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              Secure account generation and login. Authenticated users can store links to view them in their personal dashboard anytime.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 p-6 rounded-2xl text-left space-y-3 shadow-md">
            <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-xl w-fit">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-slate-900 dark:text-white font-bold text-base">Dynamic MongoDB CRUD</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              Full control over your assets. Instantly update the target destination URL of a code or delete dead links from the dashboard.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 p-6 rounded-2xl text-left space-y-3 shadow-md">
            <div className="p-3 bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-xl w-fit">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="text-slate-900 dark:text-white font-bold text-base">IP Geolocation Analytics</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              Fetch detailed country, region, city, browser, and device metrics from link clicks using the high-performance freeipapi.com.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}