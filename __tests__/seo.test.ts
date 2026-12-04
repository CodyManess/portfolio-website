import { readFile } from 'node:fs/promises'
import type { NextConfig } from 'next'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import manifest from '@/app/manifest'
import { metadata as rootMetadata, viewport } from '@/app/layout'
import { metadata as extendedMetadata } from '@/app/extended/page'
import { metadata as resumeMetadata } from '@/app/resume/page'
import { metadata as notFoundMetadata } from '@/app/not-found'
import { getPersonSchema, serializeJsonLd, siteConfig } from '@/config/site'
import OgImage, {
  alt as ogAlt,
  size as ogSize,
  contentType as ogContentType,
} from '@/app/opengraph-image'
import Icon, { generateImageMetadata } from '@/app/icon'
import AppleIcon, {
  size as appleIconSize,
  contentType as appleIconContentType,
} from '@/app/apple-icon'

jest.mock('next/font/local', () => () => ({
  className: 'mock-font',
  variable: '--mock-font',
}))

jest.mock('node:fs/promises', () => {
  const actual = jest.requireActual<{ readFile: typeof readFile }>(
    'node:fs/promises'
  )
  return {
    ...actual,
    readFile: jest.fn(actual.readFile),
  }
})

const mockedReadFile = readFile as jest.MockedFunction<typeof readFile>

jest.mock('next/og', () => ({
  ImageResponse: class MockImageResponse {
    element: unknown
    options: unknown
    constructor(element: unknown, options: unknown) {
      this.element = element
      this.options = options
    }
  },
}))

describe('SEO Metadata Routes', () => {
  it('generates expected robots configuration', () => {
    const result = robots()

    expect(result.rules).toEqual({
      userAgent: '*',
      allow: '/',
    })
    expect(result.sitemap).toBe('https://codymaness.com/sitemap.xml')
    expect(result).not.toHaveProperty('host')
  })

  it('generates sitemap entries for home, resume, and extended routes', () => {
    const entries = sitemap()

    expect(entries).toHaveLength(3)
    expect(entries[0]).toMatchObject({
      url: 'https://codymaness.com',
      lastModified: expect.any(Date),
      priority: 1,
    })
    expect(entries[1]).toMatchObject({
      url: 'https://codymaness.com/resume',
      lastModified: expect.any(Date),
      priority: 0.9,
    })
    expect(entries[2]).toMatchObject({
      url: 'https://codymaness.com/extended',
      lastModified: expect.any(Date),
      priority: 0.8,
    })
  })

  it('exports complete OpenGraph, Twitter, and icon metadata across routes', async () => {
    expect(ogAlt).toBe('Profile of Cody Maness')
    expect(ogSize).toEqual({ width: 1200, height: 630 })
    expect(ogContentType).toBe('image/png')

    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const ogResponse = await OgImage()
      expect(ogResponse).toBeDefined()
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      warnSpy.mockRestore()
    }

    const iconMetadata = generateImageMetadata()
    expect(iconMetadata).toEqual([
      { id: '32', size: { width: 32, height: 32 }, contentType: 'image/png' },
      {
        id: '192',
        size: { width: 192, height: 192 },
        contentType: 'image/png',
      },
      {
        id: '512',
        size: { width: 512, height: 512 },
        contentType: 'image/png',
      },
    ])
    const iconResponses = await Promise.all(
      iconMetadata.map((entry) => Icon({ id: Promise.resolve(entry.id) }))
    )
    for (const iconResponse of iconResponses) {
      expect(iconResponse).toBeDefined()
    }

    expect(appleIconSize).toEqual({ width: 180, height: 180 })
    expect(appleIconContentType).toBe('image/png')
    const appleIconResponse = AppleIcon()
    expect(appleIconResponse).toBeDefined()

    expect(viewport.colorScheme).toBe('light dark')
    expect(viewport.themeColor).toEqual([
      { media: '(prefers-color-scheme: light)', color: '#007ab8' },
      { media: '(prefers-color-scheme: dark)', color: '#020617' },
    ])

    expect(manifest()).toMatchObject({
      name: 'Cody Maness | Full-Stack Developer',
      short_name: 'Cody Maness',
      start_url: '/',
      display: 'standalone',
      icons: [
        { src: '/icon/32', sizes: '32x32', type: 'image/png' },
        { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
        {
          src: '/icon/192',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/icon/512',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
      ],
    })

    expect(notFoundMetadata.title).toBe('Page Not Found | Cody Maness')

    expect(rootMetadata.openGraph).toMatchObject({
      siteName: 'Cody Maness | Full-Stack Developer',
      locale: 'en_US',
      type: 'website',
      url: 'https://codymaness.com',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Profile of Cody Maness',
        },
      ],
    })

    expect(extendedMetadata.openGraph).toMatchObject({
      siteName: 'Cody Maness | Full-Stack Developer',
      locale: 'en_US',
      type: 'website',
      url: 'https://codymaness.com/extended',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Profile of Cody Maness',
        },
      ],
    })

    expect(resumeMetadata.openGraph).toMatchObject({
      siteName: 'Cody Maness | Full-Stack Developer',
      locale: 'en_US',
      type: 'website',
      url: 'https://codymaness.com/resume',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Profile of Cody Maness',
        },
      ],
    })
  })

  it('falls back gracefully when the OpenGraph profile photo cannot be read', async () => {
    mockedReadFile.mockRejectedValueOnce(new Error('ENOENT'))
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {})

    try {
      const ogResponse = await OgImage()

      expect(ogResponse).toBeDefined()
      expect(mockedReadFile).toHaveBeenCalledTimes(1)
      expect(warnSpy).toHaveBeenCalledWith(
        'Unable to load src/app/_assets/opengraph-avatar.jpg:',
        expect.any(Error)
      )
    } finally {
      warnSpy.mockRestore()
    }
  })

  it('generates escaped Person JSON-LD structured data and security headers', async () => {
    const schema = getPersonSchema()
    expect(schema).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.url,
    })

    const serialized = serializeJsonLd({
      ...schema,
      xssProbe: '</script><script>alert(1)</script>',
    })
    expect(serialized).not.toContain('<')
    expect(serialized).toContain('\\u003c/script>')

    // Load dynamically so Firebase App Hosting's temporary CommonJS
    // next.config.ts override does not fail `next build` type-checking (TS1192).
    const nextConfigModule = jest.requireActual<
      NextConfig & { default?: NextConfig }
    >('../next.config')
    const nextConfig: NextConfig = nextConfigModule.default ?? nextConfigModule

    expect(nextConfig.poweredByHeader).toBe(false)
    expect(nextConfig.images?.qualities).toEqual([25, 50, 75, 100])
    const headersResult = await nextConfig.headers?.()
    expect(headersResult).toHaveLength(1)
    const globalHeaders = headersResult?.[0]?.headers ?? []
    const headerMap = new Map(globalHeaders.map((h) => [h.key, h.value]))
    expect(headerMap.get('X-Frame-Options')).toBe('DENY')
    expect(headerMap.get('Cross-Origin-Opener-Policy')).toBe('same-origin')
    expect(headerMap.get('Cross-Origin-Resource-Policy')).toBe('same-origin')
    expect(headerMap.get('Content-Security-Policy')).toContain(
      "frame-ancestors 'none'"
    )
  })
})
