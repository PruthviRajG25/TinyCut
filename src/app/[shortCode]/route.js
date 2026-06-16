import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import ShortUrl from '@/models/ShortUrl';

const EXCLUDED_PATHS = ['login', 'register', 'dashboard', 'about', 'contact', 'api', 'favicon.ico'];

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { shortCode } = await params;

    // Skip if it's one of our app paths
    if (EXCLUDED_PATHS.includes(shortCode)) {
      return NextResponse.next();
    }

    const shortUrl = await ShortUrl.findOne({ shortCode });

    if (!shortUrl) {
      return NextResponse.redirect(new URL('/404', request.url));
    }

    // Get visitor IP
    let ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '8.8.8.8';
    
    // Clean up IP if it's a comma-separated list
    if (ip.includes(',')) {
      ip = ip.split(',')[0].trim();
    }

    // Geolocation API setup (freeipapi.com)
    // Localhost fallback for testing
    const isLocal = ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.') || ip.startsWith('172.16.');
    const lookupIp = isLocal ? '8.8.8.8' : ip; // Default to public IP for analytics testing

    const userAgent = request.headers.get('user-agent') || '';
    const referrer = request.headers.get('referer') || 'Direct';

    // Parse Device
    let device = 'Desktop';
    if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
      device = 'Tablet';
    } else if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(userAgent)) {
      device = 'Mobile';
    }

    // Parse Browser
    let browser = 'Other';
    if (/firefox|fxios/i.test(userAgent)) {
      browser = 'Firefox';
    } else if (/chrome|crios/i.test(userAgent)) {
      browser = 'Chrome';
    } else if (/safari/i.test(userAgent) && !/chrome/i.test(userAgent)) {
      browser = 'Safari';
    } else if (/edge|edg/i.test(userAgent)) {
      browser = 'Edge';
    } else if (/opera|opr/i.test(userAgent)) {
      browser = 'Opera';
    }

    // Fetch Geo Location from FreeIPAPI
    let geoData = {
      country: 'Unknown',
      countryCode: 'UN',
      region: 'Unknown',
      city: 'Unknown'
    };

    try {
      const geoResponse = await fetch(`https://free.freeipapi.com/api/json/${lookupIp}`, {
        next: { revalidate: 3600 } // Cache results for 1 hr
      });
      if (geoResponse.ok) {
        const data = await geoResponse.json();
        geoData.country = data.countryName || data.country || 'Unknown';
        geoData.countryCode = data.countryCode || 'UN';
        geoData.region = data.regionName || data.region || 'Unknown';
        geoData.city = data.cityName || data.city || 'Unknown';
      }
    } catch (err) {
      console.error('Failed to lookup Geolocation:', err);
    }

    // Save click analytics
    shortUrl.clicks += 1;
    shortUrl.analytics.push({
      ip,
      country: geoData.country,
      countryCode: geoData.countryCode,
      region: geoData.region,
      city: geoData.city,
      device,
      browser,
      referrer
    });

    await shortUrl.save();

    // Redirect to destination
    return NextResponse.redirect(new URL(shortUrl.originalUrl));
  } catch (error) {
    console.error('Redirect handler error:', error);
    return NextResponse.redirect(new URL('/404', request.url));
  }
}
