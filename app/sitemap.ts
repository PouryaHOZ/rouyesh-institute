import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
    return [
      {
        url: 'https://rouyesh-ac.ir/',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
      {
        url: 'https://rouyesh-ac.ir/courses',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-ac.ir/translation',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-ac.ir/aboutus',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://rouyesh-ac.ir/auth/login',
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.7,
      },
    ]
      }
