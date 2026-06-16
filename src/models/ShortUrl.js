import mongoose from 'mongoose';

const ClickAnalyticsSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  ip: String,
  country: { type: String, default: 'Unknown' },
  countryCode: { type: String, default: 'IND' },
  region: { type: String, default: 'Unknown' },
  city: { type: String, default: 'Unknown' },
  device: { type: String, default: 'Desktop' },
  browser: { type: String, default: 'Unknown' },
  referrer: { type: String, default: 'Direct' }
});

const ShortUrlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: [true, 'Original URL is required'],
  },
  shortCode: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    default: '',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null, // Allow anonymous link creation
  },
  clicks: {
    type: Number,
    default: 0,
  },
  analytics: [ClickAnalyticsSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.ShortUrl || mongoose.model('ShortUrl', ShortUrlSchema);
