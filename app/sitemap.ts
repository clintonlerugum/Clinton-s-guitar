import type { MetadataRoute } from 'next'
import { prisma } from '../lib/prisma'

const siteUrl = 'https://lerugumclintonsguitar.vercel.app'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await prisma.product.findMany({
    where: { published: true, fullPdf: { not: null } },
    select: { slug: true, updatedAt: true },
  })

  return [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/shop`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${siteUrl}/guitar-lessons-juja-thika-road`, changeFrequency: 'monthly', priority: 0.8 },
    ...products.map((product) => ({
      url: `${siteUrl}/tabs/${encodeURIComponent(product.slug)}`,
      lastModified: product.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
