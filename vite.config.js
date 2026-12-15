import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { opening, openingDisplay, pageMeta, seo } from './src/config/business.js'
import { getOpeningPhase } from './src/lib/countdown.js'

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/*
 * Writes the page title, description and sharing tags into index.html from src/config/business.js.
 * The copy matches the opening phase at build time; the page updates the title itself after that,
 * but crawlers that skip JavaScript see the built copy, so rebuild once the arena opens.
 *
 * SITE_URL is the production address (see .env.example). It is never guessed: without it the build
 * leaves out canonical, og:url, og:image and sitemap.xml, and robots.txt has no Sitemap line.
 */
function seoPlugin(siteUrl) {
  const absolute = (path) => new URL(path, siteUrl).href
  return {
    name: 'nexora-seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const meta = pageMeta[getOpeningPhase(openingDisplay.timestamp, Date.now(), opening.timeZone)]
        const tags = [
          `<title>${escape(meta.title)}</title>`,
          `<meta name="description" content="${escape(meta.description)}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:site_name" content="${escape(seo.siteName)}" />`,
          `<meta property="og:locale" content="${seo.locale}" />`,
          `<meta property="og:title" content="${escape(meta.title)}" />`,
          `<meta property="og:description" content="${escape(meta.description)}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:title" content="${escape(meta.title)}" />`,
          `<meta name="twitter:description" content="${escape(meta.description)}" />`,
        ]
        if (siteUrl) {
          const image = absolute(seo.ogImage.path)
          tags.push(
            `<link rel="canonical" href="${escape(absolute('/'))}" />`,
            `<meta property="og:url" content="${escape(absolute('/'))}" />`,
            `<meta property="og:image" content="${escape(image)}" />`,
            `<meta property="og:image:width" content="${seo.ogImage.width}" />`,
            `<meta property="og:image:height" content="${seo.ogImage.height}" />`,
            `<meta property="og:image:alt" content="${escape(seo.ogImage.alt)}" />`,
            `<meta name="twitter:image" content="${escape(image)}" />`,
            `<meta name="twitter:image:alt" content="${escape(seo.ogImage.alt)}" />`,
          )
        }
        // Headline face (Saira italic, latin subset): preload it so the hero title does not swap late.
        const font = ctx.bundle && Object.keys(ctx.bundle).find((f) => /saira-latin-wdth-italic-.*\.woff2$/.test(f))
        if (font) tags.push(`<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin />`)
        return html.replace(/<title>[^<]*<\/title>\s*<meta\s+name="description"[^>]*\/>/, tags.join('\n    '))
      },
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) {
        robots.push('', `Sitemap: ${absolute('/sitemap.xml')}`)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escape(absolute('/'))}</loc></url>\n</urlset>\n`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
    },
  }
}

function readSiteUrl(mode) {
  const raw = (process.env.SITE_URL ?? loadEnv(mode, process.cwd(), '').SITE_URL ?? '').trim()
  if (!raw) return ''
  const url = new URL(raw)
  if (url.protocol !== 'https:' || /^(localhost|127\.|0\.0\.0\.0)/.test(url.hostname)) {
    throw new Error(`SITE_URL must be the public https address, got "${raw}"`)
  }
  return url.origin
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const siteUrl = command === 'build' ? readSiteUrl(mode) : ''
  if (command === 'build' && !siteUrl) {
    console.warn('\n[nexora-seo] SITE_URL is not set: canonical, og:url, og:image and sitemap.xml are left out.\n')
  }
  return { plugins: [react(), seoPlugin(siteUrl)] }
})
