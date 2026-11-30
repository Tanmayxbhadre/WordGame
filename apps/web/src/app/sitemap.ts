import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/vs-computer`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/practice`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/auth`, changeFrequency: 'monthly', priority: 0.5 },
  ];
}
