import { MetadataRoute } from 'next';
import { posts, parsePostDate } from '@/lib/blog-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://rayyan.ninety5.in';

  // Build-time stamp: static pages are regenerated on every deploy, so the
  // sitemap honestly reflects when the site content was last built.
  const buildDate = new Date().toISOString();

  // Find the most recent blog post date to accurately represent site update cadence
  const latestBlogDate = posts.length > 0 ? parsePostDate(posts[0].date) : buildDate;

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
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/about',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/work',
      priority: 0.9,
      changeFrequency: 'weekly',
      lastModified: buildDate,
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
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/labs',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/uses',
      priority: 0.7,
      changeFrequency: 'monthly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/tools/frame-time',
      priority: 0.7,
      changeFrequency: 'yearly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/links',
      priority: 0.7,
      changeFrequency: 'monthly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/contact',
      priority: 0.8,
      changeFrequency: 'monthly',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/guestbook',
      priority: 0.6,
      changeFrequency: 'daily',
      lastModified: buildDate,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      route: '/privacy',
      priority: 0.3,
      changeFrequency: 'yearly',
      lastModified: buildDate,
    },
    {
      route: '/terms',
      priority: 0.3,
      changeFrequency: 'yearly',
      lastModified: buildDate,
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

