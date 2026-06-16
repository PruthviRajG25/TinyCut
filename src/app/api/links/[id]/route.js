import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import ShortUrl from '@/models/ShortUrl';

export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { originalUrl, shortCode, title } = await request.json();

    const link = await ShortUrl.findById(id);
    if (!link) {
      return NextResponse.json({ error: 'Link not found' }, { status: 404 });
    }

    // Verify ownership
    if (link.userId?.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized to modify this link' }, { status: 401 });
    }

    // Update validations
    if (originalUrl) {
      try {
        new URL(originalUrl);
      } catch (_) {
        return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
      }
      link.originalUrl = originalUrl;
    }

    if (shortCode && shortCode !== link.shortCode) {
      if (!/^[a-zA-Z0-9_-]+$/.test(shortCode)) {
        return NextResponse.json({ error: 'Invalid custom code characters' }, { status: 400 });
      }
      const existing = await ShortUrl.findOne({ shortCode });
      if (existing) {
        return NextResponse.json({ error: 'Short code already in use' }, { status: 400 });
      }
      link.shortCode = shortCode;
    }

    if (title !== undefined) {
      link.title = title;
    }

    await link.save();
    return NextResponse.json(link);
  } catch (error) {
    console.error('Update link error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const link = await ShortUrl.findById(id);
    if (!link) {
      return NextResponse.json({ error: 'Link not found' }, { status: 404 });
    }

    // Verify ownership
    if (link.userId?.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized to delete this link' }, { status: 401 });
    }

    await ShortUrl.deleteOne({ _id: id });
    return NextResponse.json({ message: 'Link deleted successfully' });
  } catch (error) {
    console.error('Delete link error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
