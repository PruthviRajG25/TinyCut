import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import ShortUrl from '@/models/ShortUrl';

// Generate random short code
function generateShortCode(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function GET(request) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const links = await ShortUrl.find({ userId: session.user.id }).sort({ createdAt: -1 });
    return NextResponse.json(links);
  } catch (error) {
    console.error('Fetch links error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const { originalUrl, customCode, title } = await request.json();

    if (!originalUrl) {
      return NextResponse.json({ error: 'Original URL is required' }, { status: 400 });
    }

    // Basic URL validation
    try {
      new URL(originalUrl);
    } catch (_) {
      return NextResponse.json({ error: 'Invalid URL format. Please include http:// or https://' }, { status: 400 });
    }

    let shortCode = customCode?.trim();
    if (shortCode) {
      // Validate custom code
      if (!/^[a-zA-Z0-9_-]+$/.test(shortCode)) {
        return NextResponse.json({ error: 'Custom code can only contain letters, numbers, hyphens, and underscores' }, { status: 400 });
      }
      
      const existing = await ShortUrl.findOne({ shortCode });
      if (existing) {
        return NextResponse.json({ error: 'Custom code is already in use' }, { status: 400 });
      }
    } else {
      // Generate unique short code
      let attempts = 0;
      while (attempts < 10) {
        shortCode = generateShortCode();
        const existing = await ShortUrl.findOne({ shortCode });
        if (!existing) break;
        attempts++;
      }
    }

    const newLink = await ShortUrl.create({
      originalUrl,
      shortCode,
      title: title || '',
      userId: session?.user?.id || null,
    });

    return NextResponse.json(newLink, { status: 201 });
  } catch (error) {
    console.error('Create link error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
