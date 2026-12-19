import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = 'https://djsconsulting.app';

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/auth/', '/onboarding/'],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}