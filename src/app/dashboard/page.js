'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Link2, Plus, Copy, Check, Edit2, Trash2, BarChart3, ExternalLink, Search, Loader2, Save, X, Activity } from 'lucide-react';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Form states
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [title, setTitle] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Search/Filter state
  const [searchQuery, setSearchQuery] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState(null);
  const [editOriginalUrl, setEditOriginalUrl] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editError, setEditError] = useState('');

  // Deleting state (for confirmation)
  const [deletingId, setDeletingId] = useState(null);

  // Copy helper state
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/links');
      if (res.ok) {
        const data = await res.json();
        setLinks(data);
      }
    } catch (err) {
      console.error('Failed to fetch links:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'authenticated') {
      fetchLinks();
    }
  }, [status]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setFormError('');
    setFormSuccess('');

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl, customCode, title }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to shorten URL');
      }

      setFormSuccess('Link shortened successfully!');
      setOriginalUrl('');
      setCustomCode('');
      setTitle('');
      fetchLinks();
      setTimeout(() => setFormSuccess(''), 3000);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditStart = (link) => {
    setEditingId(link._id);
    setEditOriginalUrl(link.originalUrl);
    setEditTitle(link.title || '');
    setEditError('');
  };

  const handleEditSave = async (id) => {
    setEditError('');
    try {
      const res = await fetch(`/api/links/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: editOriginalUrl, title: editTitle }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update link');
      }

      setEditingId(null);
      fetchLinks();
    } catch (err) {
      setEditError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/links/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setLinks(links.filter((l) => l._id !== id));
        setDeletingId(null);
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete link');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const copyToClipboard = (code, id) => {
    const domain = window.location.origin;
    navigator.clipboard.writeText(`${domain}/${code}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredLinks = links.filter((link) => {
    const query = searchQuery.toLowerCase();
    return (
      link.title?.toLowerCase().includes(query) ||
      link.originalUrl?.toLowerCase().includes(query) ||
      link.shortCode?.toLowerCase().includes(query)
    );
  });

  // Calculate high-level stats
  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, link) => sum + (link.clicks || 0), 0);
  const topLink = links.length > 0 ? [...links].sort((a, b) => b.clicks - a.clicks)[0] : null;

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 transition-colors duration-200">
        <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
        <p className="text-sm font-semibold tracking-wide">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-200">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-900 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-605 dark:text-slate-400 mt-1">Manage, edit, and track geolocation traffic for all your shortened links.</p>
        </div>
      </div>

      {/* Summary Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md dark:shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Link2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Total Links</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalLinks}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md dark:shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-xl">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Total Clicks</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalClicks}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md dark:shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-xl">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Top Link Clicks</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{topLink ? topLink.clicks : 0}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md dark:shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <ExternalLink className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Top Link Code</p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 truncate">
              {topLink ? `/${topLink.shortCode}` : 'N/A'}
            </h3>
          </div>
        </div>
      </div>

      {/* Main Grid: Create Link Form (Left/Top) & Links List (Right/Bottom) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Shorten New URL Form */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md dark:shadow-xl space-y-6 h-fit">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Plus className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span>Shorten a new URL</span>
          </h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1 text-left">
              <label htmlFor="url" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Destination URL</label>
              <input
                id="url"
                type="url"
                required
                placeholder="https://example.com/very-long-url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
              />
            </div>

            <div className="space-y-1 text-left">
              <label htmlFor="title" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Title (Optional)</label>
              <input
                id="title"
                type="text"
                placeholder="Dashboard target"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
              />
            </div>

            <div className="space-y-1 text-left">
              <label htmlFor="custom" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Custom Code (Optional)</label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-slate-400 dark:text-slate-600 text-xs select-none">/</span>
                <input
                  id="custom"
                  type="text"
                  placeholder="marketing-code"
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-6 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={actionLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-505 disabled:bg-indigo-600/50 text-white font-semibold py-3 rounded-xl transition cursor-pointer text-sm"
            >
              {actionLoading ? 'Shortening...' : 'Shorten Link'}
            </button>
          </form>

          {formError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-650 dark:text-rose-400 rounded-xl text-xs text-left">
              {formError}
            </div>
          )}

          {formSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-650 dark:text-emerald-400 rounded-xl text-xs text-left">
              {formSuccess}
            </div>
          )}
        </div>

        {/* Links List */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Search bar */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search links by title, target URL, or short code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-2xl pl-11 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition shadow-md"
            />
          </div>

          {/* Links list container */}
          {filteredLinks.length === 0 ? (
            <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 border-dashed p-12 rounded-2xl text-center text-slate-500 space-y-2">
              <Link2 className="h-8 w-8 text-slate-405 mx-auto" />
              <p className="text-sm font-semibold">No links found</p>
              <p className="text-xs">Create your first shortened URL using the form on the left.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLinks.map((link) => {
                const displayShortUrl = `/${link.shortCode}`;
                const isEditing = editingId === link._id;
                const isDeleting = deletingId === link._id;

                return (
                  <div
                    key={link._id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl shadow-md dark:shadow-xl hover:border-slate-350 dark:hover:border-slate-700/80 transition duration-200 space-y-4"
                  >
                    {isEditing ? (
                      /* Editing View */
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Editing Link</h3>
                          <button onClick={() => setEditingId(null)} className="text-slate-405 hover:text-slate-600 dark:hover:text-slate-400">
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="space-y-2">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Link Title</label>
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white text-xs outline-none focus:border-indigo-500 transition"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Destination URL</label>
                            <input
                              type="url"
                              value={editOriginalUrl}
                              onChange={(e) => setEditOriginalUrl(e.target.value)}
                              className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-white text-xs outline-none focus:border-indigo-500 transition"
                            />
                          </div>
                        </div>
                        {editError && (
                          <p className="text-[10px] text-rose-500 dark:text-rose-400">{editError}</p>
                        )}
                        <div className="flex space-x-2 justify-end pt-1">
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs px-3 py-1.5 rounded-lg transition"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleEditSave(link._id)}
                            className="bg-indigo-650 hover:bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition font-semibold"
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>Save Changes</span>
                          </button>
                        </div>
                      </div>
                    ) : isDeleting ? (
                      /* Deleting Confirmation View */
                      <div className="p-2 space-y-3 text-center">
                        <p className="text-sm text-slate-750 dark:text-slate-300">
                          Are you sure you want to delete <span className="text-rose-600 dark:text-rose-400 font-semibold">/{link.shortCode}</span>? This action cannot be undone.
                        </p>
                        <div className="flex justify-center space-x-3">
                          <button
                            onClick={() => setDeletingId(null)}
                            className="bg-slate-105 dark:bg-slate-800 hover:bg-slate-205 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs px-4 py-2 rounded-lg transition"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleDelete(link._id)}
                            className="bg-rose-600 hover:bg-rose-500 text-white text-xs px-4 py-2 rounded-lg transition font-semibold"
                          >
                            Yes, Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Standard View */
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
                              {link.title || link.originalUrl}
                            </h3>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-slate-700 dark:text-slate-300 shrink-0">Short Code:</span>
                            <a
                              href={displayShortUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-bold hover:underline inline-flex items-center space-x-1"
                            >
                              <span>/{link.shortCode}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <span className="text-slate-300 dark:text-slate-650 select-none">|</span>
                            <span className="truncate max-w-[250px]" title={link.originalUrl}>
                              {link.originalUrl}
                            </span>
                          </div>
                        </div>

                        {/* Actions block */}
                        <div className="flex items-center space-x-2 shrink-0 self-end md:self-start">
                          {/* Clicks counter */}
                          <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{link.clicks || 0}</span>
                            <span className="text-slate-500 dark:text-slate-400">clicks</span>
                          </div>

                          {/* Copy button */}
                          <button
                            onClick={() => copyToClipboard(link.shortCode, link._id)}
                            className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition cursor-pointer"
                            title="Copy short link"
                          >
                            {copiedId === link._id ? (
                              <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400 animate-scaleIn" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>

                          {/* Analytics link */}
                          <Link
                            href={`/dashboard/analytics/${link._id}`}
                            className="p-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 rounded-xl transition"
                            title="View Traffic Analytics"
                          >
                            <BarChart3 className="h-4 w-4" />
                          </Link>

                          {/* Edit button */}
                          <button
                            onClick={() => handleEditStart(link)}
                            className="p-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition cursor-pointer"
                            title="Edit target destination"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>

                          {/* Delete button */}
                          <button
                            onClick={() => setDeletingId(link._id)}
                            className="p-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 hover:border-rose-500/20 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl transition cursor-pointer"
                            title="Delete link"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
