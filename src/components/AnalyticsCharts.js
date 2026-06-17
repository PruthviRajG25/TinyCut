'use client';

import { useMemo, useState, useEffect } from 'react';
import { Globe, Monitor, Smartphone, Tablet, Compass, Link as LinkIcon, Calendar, Activity } from 'lucide-react';

export default function AnalyticsCharts({ analytics = [] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid running timezone/date evaluations on the server to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-[350px] flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md p-6">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="h-8 w-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded"></div>
        </div>
      </div>
    );
  }
  // 1. Process Timeline (Clicks by Date - Last 7 Days)
  const timelineData = useMemo(() => {
    const dates = {};
    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dates[dateStr] = 0;
    }

    analytics.forEach((click) => {
      const dateStr = new Date(click.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (dates[dateStr] !== undefined) {
        dates[dateStr]++;
      }
    });

    return Object.entries(dates).map(([date, count]) => ({ label: date, value: count }));
  }, [analytics]);

  // Max value for timeline scaling
  const maxTimelineValue = useMemo(() => {
    const vals = timelineData.map((d) => d.value);
    const max = Math.max(...vals);
    return max === 0 ? 1 : max;
  }, [timelineData]);

  // 2. Process Countries
  const countryData = useMemo(() => {
    const countries = {};
    analytics.forEach((click) => {
      const name = click.country || 'Unknown';
      const code = click.countryCode || 'UN';
      if (!countries[name]) {
        countries[name] = { count: 0, code };
      }
      countries[name].count++;
    });

    return Object.entries(countries)
      .map(([name, data]) => ({ name, count: data.count, code: data.code }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [analytics]);

  // 3. Process Devices
  const deviceData = useMemo(() => {
    const devices = { Desktop: 0, Mobile: 0, Tablet: 0 };
    analytics.forEach((click) => {
      const dev = click.device || 'Desktop';
      if (devices[dev] !== undefined) {
        devices[dev]++;
      } else {
        devices['Desktop']++;
      }
    });
    return Object.entries(devices).map(([name, count]) => ({ name, count }));
  }, [analytics]);

  // 4. Process Referrers
  const referrerData = useMemo(() => {
    const referrers = {};
    analytics.forEach((click) => {
      let ref = click.referrer || 'Direct';
      // Clean referrers
      if (ref.startsWith('http')) {
        try {
          ref = new URL(ref).hostname;
        } catch (_) {}
      }
      referrers[ref] = (referrers[ref] || 0) + 1;
    });

    return Object.entries(referrers)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [analytics]);

  // 5. Process Browsers
  
  const browserData = useMemo(() => {
    const browsers = {};
    analytics.forEach((click) => {
      const b = '🌐 '+click.browser || 'Unknown';
      browsers[b] = (browsers[b] || 0) + 1;
    });

    return Object.entries(browsers)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [analytics]);

  // Total Clicks
  const totalClicks = analytics.length;

  // SVG dimensions for timeline
  const width = 500;
  const height = 180;
  const padding = 35;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Generate SVG points for timeline
  const points = useMemo(() => {
    if (timelineData.length === 0) return '';
    return timelineData
      .map((d, index) => {
        const x = padding + (index / (timelineData.length - 1)) * chartWidth;
        const y = padding + chartHeight - (d.value / maxTimelineValue) * chartHeight;
        return `${x},${y}`;
      })
      .join(' ');
  }, [timelineData, chartWidth, chartHeight, maxTimelineValue]);

  // Generate SVG gradient area points
  const areaPoints = useMemo(() => {
    if (timelineData.length === 0) return '';
    const firstX = padding;
    const lastX = padding + chartWidth;
    const baseY = padding + chartHeight;
    return `${firstX},${baseY} ${points} ${lastX},${baseY}`;
  }, [points, chartWidth, chartHeight]);

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl flex items-center space-x-4 shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition duration-300">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Clicks</p>
            <h3 className="text-slate-900 dark:text-white text-2xl font-bold mt-1">{totalClicks}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl flex items-center space-x-4 shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition duration-300">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-650 dark:text-purple-400">
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Top Country</p>
            <h3 className="text-slate-900 dark:text-white text-xl font-bold mt-1 truncate max-w-[150px]">
              {countryData[0] ? `${countryData[0].name}` : 'N/A'}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl flex items-center space-x-4 shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition duration-300">
          <div className="p-3 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400">
            <Monitor className="h-6 w-6" />
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Top Device</p>
            <h3 className="text-slate-900 dark:text-white text-xl font-bold mt-1">
              {deviceData.sort((a,b) => b.count - a.count)[0]?.count > 0 
                ? deviceData.sort((a,b) => b.count - a.count)[0].name 
                : 'N/A'}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-2xl flex items-center space-x-4 shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition duration-300">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-650 dark:text-emerald-400">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Last Activity</p>
            <h3 className="text-slate-900 dark:text-white text-md font-bold mt-1">
              {analytics.length > 0
                ? new Date(analytics[analytics.length - 1].timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })
                : 'No clicks yet'}
            </h3>
          </div>
        </div>
      </div>

      {/* Timeline Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl">
        <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 flex items-center space-x-2">
          <Activity className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
          <span>Clicks Over Time (Last 7 Days)</span>
        </h3>
        
        {totalClicks === 0 ? (
          <div className="h-48 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
            No visitor traffic recorded yet.
          </div>
        ) : (
          <div className="relative w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
                const y = padding + r * chartHeight;
                return (
                  <line
                    key={i}
                    x1={padding}
                    y1={y}
                    x2={padding + chartWidth}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth="1"
                    strokeDasharray="4"
                  />
                );
              })}

              {/* Area path */}
              <polygon points={areaPoints} fill="url(#chartGradient)" />

              {/* Line path */}
              <polyline points={points} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />

              {/* Interactive Dots & Tooltips */}
              {timelineData.map((d, index) => {
                const x = padding + (index / (timelineData.length - 1)) * chartWidth;
                const y = padding + chartHeight - (d.value / maxTimelineValue) * chartHeight;
                return (
                  <g key={index} className="group cursor-pointer">
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      className="fill-indigo-500 stroke-white dark:stroke-slate-950 stroke-2 group-hover:r-6 group-hover:fill-purple-500 dark:group-hover:fill-purple-400 transition-all duration-200"
                    />
                    {/* Text Label above dot */}
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      className="fill-indigo-650 dark:fill-indigo-300 text-[9px] font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      {d.value}
                    </text>
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {timelineData.map((d, index) => {
                const x = padding + (index / (timelineData.length - 1)) * chartWidth;
                return (
                  <text
                    key={index}
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    className="fill-slate-400 dark:fill-slate-500 text-[9px] font-medium"
                  >
                    {d.label}
                  </text>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Grid Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Country Breakdown */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 flex items-center space-x-2">
              <Globe className="h-5 w-5 text-indigo-550 dark:text-indigo-400" />
              <span>Top Geolocations</span>
            </h3>
            {countryData.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                No location data available.
              </div>
            ) : (
              <div className="space-y-4">
                {countryData.map((c, i) => {
                  const pct = totalClicks > 0 ? (c.count / totalClicks) * 100 : 0;
                  return (
                    <div key={i} className="space-y-1">
                       <div className="flex justify-between text-sm">
                        <span className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                          <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 rounded-md font-bold uppercase">
                            {c.code}
                          </span>
                          <span>{c.name}</span>
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-semibold">{c.count} clicks ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-indigo-550 to-purple-505 dark:from-indigo-500 dark:to-purple-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 flex items-center space-x-2">
              <Monitor className="h-5 w-5 text-indigo-550 dark:text-indigo-400" />
              <span>Devices Breakdown</span>
            </h3>
            {totalClicks === 0 ? (
              <div className="h-40 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                No device data available.
              </div>
            ) : (
              <div className="space-y-4">
                {deviceData.map((d, i) => {
                  const pct = totalClicks > 0 ? (d.count / totalClicks) * 100 : 0;
                  const getIcon = (name) => {
                    if (name === 'Mobile') return <Smartphone className="h-4 w-4" />;
                    if (name === 'Tablet') return <Tablet className="h-4 w-4" />;
                    return <Monitor className="h-4 w-4" />;
                  };
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                          <span className="text-slate-500 dark:text-slate-400">{getIcon(d.name)}</span>
                          <span>{d.name}</span>
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-semibold">{d.count} clicks ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-pink-500 to-indigo-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Referrer Channels */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 flex items-center space-x-2">
              <LinkIcon className="h-5 w-5 text-indigo-555 dark:text-indigo-400" />
              <span>Referrers</span>
            </h3>
            {referrerData.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                No referrer data available.
              </div>
            ) : (
              <div className="space-y-4">
                {referrerData.map((r, i) => {
                  const pct = totalClicks > 0 ? (r.count / totalClicks) * 100 : 0;
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-705 dark:text-slate-300 truncate max-w-[200px]">{r.name}</span>
                        <span className="text-slate-500 dark:text-slate-400 font-semibold">{r.count} ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-indigo-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Browser breakdown */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-4 flex items-center space-x-2">
              <Compass className="h-5 w-5 text-indigo-555 dark:text-indigo-400" />
              <span>Browsers</span>
            </h3>
            {browserData.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                No browser data available.
              </div>
            ) : (
              <div className="space-y-4">
                {browserData.map((b, i) => {
                  const pct = totalClicks > 0 ? (b.count / totalClicks) * 100 : 0;
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-705 dark:text-slate-300">{b.name}</span>
                        <span className="text-slate-500 dark:text-slate-400 font-semibold">{b.count} ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

