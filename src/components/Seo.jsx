import { useEffect } from 'react'

export const SITE = {
  name: 'Resourcexity',
  url: 'https://resourcexity.com',
  image: 'https://resourcexity.com/og-image.png',
  locale: 'en_NG'
}

/**
 * Per-page SEO tags. Usage:  <Seo title="..." description="..." path="/pricing" />
 *
 * ✅ FIX: vite-react-ssg's <Head> removed. How it works now:
 *   - while prerendering (Node) this component only RECORDS its props on
 *     globalThis.__rxSeo; scripts/prerender.mjs turns them into <head> tags with <SeoTags/>;
 *   - in the browser it renders nothing, so it can never cause a hydration mismatch
 *     (the tags are already in the static HTML).
 *
 * noindex — true for pages that must stay out of Google (the 404)
 * jsonLd  — optional object (or array) of schema.org data
 */
export default function Seo(props) {
  if (typeof window === 'undefined') globalThis.__rxSeo = props
  // dev server only (no prerendered head there): keep the tab title useful
  useEffect(() => { if (import.meta.env.DEV && props.title) document.title = props.title }, [props.title])
  return null
}

/** Builds the <head> tags for one page. Used only by scripts/prerender.mjs. */
export function SeoTags({
  title,
  description,
  path = '/',
  image = SITE.image,
  noindex = false,
  jsonLd
}) {
  const url = `${SITE.url}${path}`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* a noindex page (the 404) should not declare a canonical URL */}
      {!noindex && <link rel="canonical" href={url} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && (
        <script
          type="application/ld+json"
          // "<" is escaped so the JSON can never close the <script> tag early
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
    </>
  )
}
