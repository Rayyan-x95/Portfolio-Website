import { MetadataRoute } from 'next';
import { posts, parsePostDate } from '@/lib/blog-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://rayyan.ninety5.in';

  // Find the most recent blog post date to accurately represent site update cadence
  const latestBlogDate = posts.length > 0 ? parsePostDate(posts[0].date) : new Date().toISOString();

  interface StaticRouteConfig {
    route: string;
    priority: number;
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
    lastModified: string;
    images?: string[];
  }

  const staticRoutes: StaticRouteConfig[] = [
    {
      route: '',
      priority: 1.0,
      changeFrequency: 'weekly',
      lastModified: '2026-11-27T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`, `${baseUrl}/profile.webp`],
    },
    {
      route: '/about',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/profile.webp`],
    },
    {
      route: '/work',
      priority: 0.9,
      changeFrequency: 'weekly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/blogs',
      priority: 0.9,
      changeFrequency: 'weekly',
      lastModified: latestBlogDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/services',
      priority: 0.9,
      changeFrequency: 'monthly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/labs',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/uses',
      priority: 0.7,
      changeFrequency: 'monthly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/links',
      priority: 0.7,
      changeFrequency: 'monthly',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/profile.webp`],
    },
    {
      route: '/contact',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: '2026-11-27T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/guestbook',
      priority: 0.6,
      changeFrequency: 'daily',
      lastModified: '2026-11-07T00:00:00.000Z',
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/privacy',
      priority: 0.3,
      changeFrequency: 'yearly',
      lastModified: '2026-11-07T00:00:00.000Z',
    },
    {
      route: '/terms',
      priority: 0.3,
      changeFrequency: 'yearly',
      lastModified: '2026-11-07T00:00:00.000Z',
    },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(
    ({ route, priority, changeFrequency, lastModified, images }) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency,
      priority,
      ...(images ? { images } : {}),
    })
  );

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const postIsoDate = parsePostDate(post.date);

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: postIsoDate,
      changeFrequency: 'monthly' as const,
      priority: post.featured ? 0.85 : 0.8,
      images: [`${baseUrl}/og-image.png`],
    };
  });

  return [...staticEntries, ...blogEntries];
}

