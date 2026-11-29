import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const origin = 'https://www.sefakoyfinal.com';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/panel'],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
