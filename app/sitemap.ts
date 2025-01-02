import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
    return [
      {
        url: 'https://rouyesh-institute.vercel.app',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
      {
        url: 'https://rouyesh-institute.vercel.app/courses',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-institute.vercel.app/translation',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-institute.vercel.app/aboutus',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-institute.vercel.app/auth/login',
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.7,
      },
    ]
      }
