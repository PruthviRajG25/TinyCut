import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import ShortUrl from '@/models/ShortUrl';
import AnalyticsCharts from '@/components/AnalyticsCharts';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Calendar, Link2 } from 'lucide-react';

export const metadata = {
  title: 'Link Traffic Analytics - TinyCut',
};

export default async function AnalyticsPage({ params }) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect('/login');
  }

  await dbConnect();
  
  // Await the params check in Next 15+
  const { id } = await params;

  let shortUrl;
  try {
    shortUrl = await ShortUrl.findById(id);
  } catch (err) {
    console.error('Invalid ID format:', err);
    redirect('/dashboard');
  }

  if (!shortUrl) {
    redirect('/dashboard');
  }

  // Check ownership
  if (shortUrl.userId?.toString() !== session.user.id) {
    redirect('/dashboard');
  }

  // Convert to plain object for client component serialization
  const serializedUrl = JSON.parse(JSON.stringify(shortUrl));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-700 dark:text-slate-300 transition-colors duration-200">
      
      {/* Header Back Button & Title */}
      <div className="space-y-4 border-b border-slate-200 dark:border-slate-900 pb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-sm font-semibold transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Traffic Analytics
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Detailed metrics for: <span className="text-slate-900 dark:text-white font-bold">{serializedUrl.title || 'Untitled Link'}</span>
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Created time */}
            <div className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs flex items-center space-x-2 shadow-sm">
              <Calendar className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-slate-500 dark:text-slate-400">Created:</span>
              <span className="text-slate-900 dark:text-white font-semibold">
                {new Date(serializedUrl.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>

            {/* Destination URL Link */}
            <a
              href={serializedUrl.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs flex items-center justify-center space-x-2 text-indigo-650 dark:text-indigo-400 hover:text-indigo-750 dark:hover:text-indigo-300 transition shadow-sm"
            >
              <Link2 className="h-4 w-4" />
              <span className="max-w-[150px] truncate">{serializedUrl.originalUrl}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Analytics Charts Component */}
      <AnalyticsCharts analytics={serializedUrl.analytics || []} />
      
      {/* Recent Clicks Log table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-md dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-slate-900 dark:text-white font-bold text-lg">Raw Visitor Log</h3>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Showing latest 50 clicks</span>
        </div>
        
        {serializedUrl.analytics?.length === 0 ? (
          <p className="text-center text-slate-400 dark:text-slate-500 text-sm py-6">No raw click logs available yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs text-slate-600 dark:text-slate-400">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">IP Address</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Device</th>
                  <th className="py-3 px-4">Browser</th>
                  <th className="py-3 px-4">Referrer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {serializedUrl.analytics
                  .slice()
                  .reverse()
                  .slice(0, 50)
                  .map((click, index) => (
                    <tr key={index} className="hover:bg-slate-100/50 dark:hover:bg-slate-950/40 transition">
                      <td className="py-3 px-4 whitespace-nowrap">
                        {new Date(click.timestamp).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3 px-4 font-mono">{click.ip || 'Unknown'}</td>
                      <td className="py-3 px-4">
                        {click.country || 'Unknown'}
                      </td>
                      <td className="py-3 px-4">{click.device || 'Desktop'}</td>
                      <td className="py-3 px-4">{click.browser || 'Unknown'}</td>
                      <td className="py-3 px-4 truncate max-w-[150px]" title={click.referrer}>
                        {click.referrer || 'Direct'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
