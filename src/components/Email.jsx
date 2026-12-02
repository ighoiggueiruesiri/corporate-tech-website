import { useEffect, useState } from 'react'

/**
 * ✅ FIX (hydration errors #418/#423/#425): hosts/CDNs such as Cloudflare
 * ("Email Address Obfuscation") rewrite e-mail addresses found in HTML, e.g.
 * into "[email protected]" plus an extra <span>. React then sees different
 * HTML from what it rendered and throws away the whole prerendered page.
 *
 * These components keep the address OUT of the prerendered HTML and add it in
 * the browser after hydration, so no host can rewrite it and nothing can mismatch.
 * (The address is still in your JSON-LD, so search engines can read it.)
 */
function useMounted() {
  const [m, setM] = useState(false)
  useEffect(() => setM(true), [])
  return m
}

/** <a> that becomes a mailto link after load. `children` = icon etc. shown before the address. */
export function EmailLink({ address, children, fallback = 'Email us', ...props }) {
  const mounted = useMounted()
  return mounted ? (
    <a href={`mailto:${address}`} {...props}>{children} {address}</a>
  ) : (
    <a href="/#contact-us" {...props}>{children} {fallback}</a>
  )
}

/** Plain text address (no link), filled in after load. */
export function EmailText({ address, fallback = 'Email available on request' }) {
  const mounted = useMounted()
  return <>{mounted ? address : fallback}</>
}
