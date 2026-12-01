import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type HeadConfig } from 'vitepress'
import { createBuildTimeDiagramsPlugin } from 'vitepress-plugin-diagrams'

// https://vitepress.dev/reference/site-config
const base = '/DiffusionDocs/'
const siteTitle = 'Diffusion Docs'
const siteDescription =
  'Practical, tool-agnostic reference for diffusion image generation: workflows, prompting, LoRAs, samplers, model families, and troubleshooting.'
// Public origin + base. Used for canonical URLs, the sitemap, and social cards.
const siteUrl = `https://bubbafett5611.github.io${base}`
const socialImage = `${siteUrl}images/og-card.png`

/**
 * Builds a fallback meta description from the first prose paragraph of a page,
 * so every page gets a unique description even without `description` frontmatter.
 */
function extractDescription(markdown: string): string | undefined {
  const body = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---[ \t]*(\r?\n|$)/, '')
  const parts: string[] = []
  for (const raw of body.split(/\n\s*\n/)) {
    const block = raw.trim()
    if (!block) continue
    // Stop at the first section heading so descriptions come from the intro only.
    if (/^##/.test(block)) break
    if (/^(#|:::|<|```|\||-|\*|\d+\.|>|!\[)/.test(block)) continue
    parts.push(
      block
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[`*_]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    if (parts.join(' ').length >= 110) break
  }
  const text = parts.join(' ')
  if (text.length < 40) return undefined
  if (text.length <= 160) return text
  const cut = text.slice(0, 157)
  return `${cut.slice(0, cut.lastIndexOf(' '))}...`
}

function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${siteUrl}${path}`
}

const { configureMarkdown, vitePlugin } = createBuildTimeDiagramsPlugin({
  diagramsDir: 'docs/public/diagrams',
  publicPath: `${base}diagrams`,
  diagramsDistDir: 'diagrams',
  enableFileImports: false
})

const guidesSidebar = [
  {
    text: 'Getting Started',
    items: [
      { text: 'Introduction', link: '/guides/getting-started/introduction' },
      { text: 'What Is Diffusion?', link: '/guides/getting-started/what-is-diffusion' },
      { text: 'Your First Workflow', link: '/guides/getting-started/first-workflow' },
      { text: 'Choose A Generation Path', link: '/guides/getting-started/choose-a-generation-path' },
      { text: 'Hosted Or Local?', link: '/guides/getting-started/hosted-or-local' },
      { text: 'Common Terms', link: '/guides/getting-started/common-terms' },
      { text: 'Where To Go Next', link: '/guides/getting-started/where-to-go-next' }
    ],
    collapsed: true
  },
  {
    text: 'Workflows',
    items: [
      { text: 'Overview', link: '/guides/workflows/' },
      { text: 'Text-To-Image', link: '/guides/workflows/text-to-image' },
      { text: 'Image-To-Image', link: '/guides/workflows/image-to-image' },
      { text: 'Inpainting', link: '/guides/workflows/inpainting' },
      { text: 'Instruction-Based Editing', link: '/guides/workflows/instruction-editing' },
      { text: 'Upscaling And Refinement', link: '/guides/workflows/upscaling-refinement' }
    ],
    collapsed: true
  },
  {
    text: 'Prompting',
    items: [
      { text: 'Overview', link: '/guides/prompting/' },
      { text: 'Prompt Structure', link: '/guides/prompting/prompt-structure' },
      { text: 'Negative Prompts', link: '/guides/prompting/negative-prompts' },
      { text: 'Prompt Weighting', link: '/guides/prompting/prompt-weighting' },
      { text: 'Model-Specific Behavior', link: '/guides/prompting/model-specific-behavior' }
    ],
    collapsed: true
  },
  {
    text: 'LoRAs',
    items: [
      { text: 'Overview', link: '/guides/loras/' },
      { text: 'What Are LoRAs?', link: '/guides/loras/what-are-loras' },
      { text: 'Trigger Words And Weights', link: '/guides/loras/trigger-words-and-weights' },
      { text: 'LoRA Compatibility', link: '/guides/loras/compatibility' },
      { text: 'Stacking LoRAs', link: '/guides/loras/stacking-loras' },
      { text: 'LoRA Troubleshooting', link: '/guides/loras/troubleshooting' }
    ],
    collapsed: true
  }
]

const referenceSidebar = [
  {
    text: 'Concepts',
    items: [
      { text: 'Overview', link: '/reference/concepts/' },
      { text: 'Conditioning', link: '/reference/concepts/conditioning' },
      { text: 'Denoising', link: '/reference/concepts/denoising' },
      { text: 'Latent Space', link: '/reference/concepts/latent-space' },
      { text: 'Samplers And Schedulers', link: '/reference/concepts/samplers-and-schedulers' },
      { text: 'Seeds And Reproducibility', link: '/reference/concepts/seeds-and-reproducibility' },
      { text: 'Checkpoints, VAEs, And Adapters', link: '/reference/concepts/checkpoints-vaes-adapters' }
    ],
    collapsed: true
  },
  {
    text: 'Models',
    items: [
      { text: 'Overview', link: '/reference/models/' },
      { text: 'Model Families', link: '/reference/models/model-families' },
      {
        text: 'Model Notes',
        collapsed: true,
        items: [
          { text: 'Anima', link: '/reference/models/anima' },
          { text: 'Chroma', link: '/reference/models/chroma' },
          { text: 'FLUX.1 Krea [dev]', link: '/reference/models/flux-1-krea-dev' },
          { text: 'FLUX.2', link: '/reference/models/flux-2' },
          { text: 'FLUX 3', link: '/reference/models/flux-3' },
          { text: 'Ideogram 4', link: '/reference/models/ideogram-4' },
          { text: 'Krea 2 And Krea 2 Turbo', link: '/reference/models/krea-2' },
          { text: 'Lumina-Image 2.0', link: '/reference/models/lumina-image-2' },
          { text: 'MiniMax-H3-Image', link: '/reference/models/minimax-h3-image' },
          { text: 'MOSS-Image', link: '/reference/models/moss-image' },
          { text: 'Qwen-Image', link: '/reference/models/qwen-image' },
          { text: 'Z-Image', link: '/reference/models/z-image' }
        ]
      },
      { text: 'Checkpoint Formats', link: '/reference/models/checkpoint-formats' },
      { text: 'Model Compatibility', link: '/reference/models/compatibility' },
      { text: 'Licensing And Sources', link: '/reference/models/licensing-and-sources' }
    ],
    collapsed: true
  },
  {
    text: 'Tools',
    items: [
      { text: 'Overview', link: '/reference/tools/' },
      { text: 'Generation Tools', link: '/reference/tools/generation-tools' },
      { text: 'Hosted Image Models', link: '/reference/tools/hosted-image-models' }
    ],
    collapsed: true
  },
  {
    text: 'Troubleshooting',
    items: [
      { text: 'Overview', link: '/reference/troubleshooting/' },
      { text: 'Prompt Ignored', link: '/reference/troubleshooting/prompt-ignored' },
      { text: 'Bad Anatomy Or Text', link: '/reference/troubleshooting/bad-anatomy-or-text' },
      { text: 'Muddy Detail', link: '/reference/troubleshooting/muddy-detail' },
      { text: 'Repeated Objects', link: '/reference/troubleshooting/repeated-objects' },
      { text: 'Color Problems', link: '/reference/troubleshooting/color-problems' },
      { text: 'Out Of Memory', link: '/reference/troubleshooting/out-of-memory' }
    ],
    collapsed: true
  },
  {
    text: 'Theory',
    items: [
      { text: 'Overview', link: '/reference/theory/' },
      { text: 'Denoising Theory', link: '/reference/theory/denoising' },
      { text: 'Latent Diffusion', link: '/reference/theory/latent-diffusion' },
      { text: 'Classifier-Free Guidance', link: '/reference/theory/classifier-free-guidance' },
      { text: 'Text Encoders', link: '/reference/theory/text-encoders' }
    ],
    collapsed: true
  },
  {
    text: 'Glossary',
    items: [
      { text: 'Overview', link: '/reference/glossary/' }
    ],
    collapsed: true
  }
]

export default defineConfig({
  lang: 'en-US',
  title: siteTitle,
  description: siteDescription,
  base,
  srcExclude: ['public/**', 'README.md'],
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: siteUrl
  },
  markdown: {
    config: (md) => configureMarkdown(md)
  },
  vite: {
    plugins: [vitePlugin()]
  },
  themeConfig: {
    logo: { src: '/images/Logo.png', alt: 'Diffusion Docs logo' },
    search: {
      provider: 'local'
    },
    editLink: {
      pattern: 'https://github.com/bubbafett5611/DiffusionDocs/edit/main/docs/:path',
      text: 'Suggest a correction on GitHub'
    },
    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium' }
    },
    footer: {
      message: 'Released under the MIT License. Corrections and contributions welcome.',
      copyright: 'Diffusion Docs contributors'
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Booru Tags', link: '/booru-tag-browser' },
      {
        text: 'Guides',
        items: [
          { text: 'All Guides', link: '/guides/' },
          { text: 'Getting Started', link: '/guides/getting-started/introduction' },
          { text: 'Workflows', link: '/guides/workflows/' },
          { text: 'Prompting', link: '/guides/prompting/' },
          { text: 'LoRAs', link: '/guides/loras/' }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'All Reference', link: '/reference/' },
          { text: 'Concepts', link: '/reference/concepts/' },
          { text: 'Models', link: '/reference/models/' },
          { text: 'Tools', link: '/reference/tools/' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting/' },
          { text: 'Theory', link: '/reference/theory/' },
          { text: 'Glossary', link: '/reference/glossary/' }
        ]
      }
    ],

    sidebar: {
      '/guides/': guidesSidebar,
      '/reference/': referenceSidebar
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/bubbafett5611/DiffusionDocs' }
    ]
  },
  head: [
    ['link', { rel: 'icon', href: `${base}images/favicon/favicon.ico`, sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${base}images/favicon/favicon-32x32.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}images/favicon/apple-touch-icon.png` }],
    ['link', { rel: 'manifest', href: `${base}images/favicon/site.webmanifest` }],
    ['meta', { name: 'theme-color', content: '#646cff' }],
    ['meta', { property: 'og:site_name', content: siteTitle }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:image', content: socialImage }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: socialImage }]
  ],

  transformPageData(pageData, { siteConfig }) {
    if (pageData.frontmatter.description || pageData.isNotFound) return
    try {
      const source = readFileSync(join(siteConfig.srcDir, pageData.relativePath), 'utf8')
      const description = extractDescription(source)
      if (description) pageData.description = description
    } catch {
      // Keep the site-wide description if the source cannot be read.
    }
  },

  transformHead({ pageData }) {
    if (pageData.isNotFound) return []
    const isHome = pageData.relativePath === 'index.md'
    const url = pageUrl(pageData.relativePath)
    const title = isHome ? siteTitle : `${pageData.title} | ${siteTitle}`
    const description = pageData.description || siteDescription
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }]
    ]
    const jsonLd = isHome
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteTitle,
          url: siteUrl,
          description
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: pageData.title,
          description,
          url,
          inLanguage: 'en-US',
          ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
          isPartOf: { '@type': 'WebSite', name: siteTitle, url: siteUrl }
        }
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])
    return head
  }
})
