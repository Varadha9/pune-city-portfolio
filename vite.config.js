import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'

const pages = ['/', '/projects/']

function siteMetadata(siteUrl) {
  const url = new URL(siteUrl)
  if (!['http:', 'https:'].includes(url.protocol) || url.href !== url.origin + '/') {
    throw new Error('PORTFOLIO_SITE_URL must be an HTTP(S) origin without a path, query, or fragment.')
  }
  const origin = url.origin
  const imageUrl = origin + '/social-preview.jpg'

  return {
    name: 'portfolio-site-metadata',
    transformIndexHtml(_html, context) {
      const path = context.filename.endsWith('/projects/index.html') ? pages[1] : pages[0]
      const pageUrl = origin + path
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: pageUrl } },
        { tag: 'meta', attrs: { property: 'og:url', content: pageUrl } },
        { tag: 'meta', attrs: { property: 'og:image', content: imageUrl } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Neon-lit Pune City boulevard' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: imageUrl } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'Neon-lit Pune City boulevard' } },
      ]
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: '<?xml version="1.0" encoding="UTF-8"?>\n'
          + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + pages.map(path => '  <url><loc>' + origin + path + '</loc></url>\n').join('')
          + '</urlset>\n',
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const { PORTFOLIO_SITE_URL } = loadEnv(mode, process.cwd(), 'PORTFOLIO_')
  return {
    base: './',
    plugins: [react(), ...(PORTFOLIO_SITE_URL ? [siteMetadata(PORTFOLIO_SITE_URL)] : [])],
    build: {
      rolldownOptions: {
        input: {
          portfolio: fileURLToPath(new URL('./index.html', import.meta.url)),
          projects: fileURLToPath(new URL('./projects/index.html', import.meta.url)),
        },
      },
    },
  }
})
