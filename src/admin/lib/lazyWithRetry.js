import { lazy } from 'react'

// React.lazy wrapper for code-split pages.
// After a new deploy, the old hashed chunk files no longer exist. A tab opened
// before the deploy would fail to load a page it hasn't visited yet; reload
// once so it gets the new build. The sessionStorage flag stops a reload loop.
const RELOAD_FLAG = 'clinic_admin_chunk_reload'

// Page.preload() downloads the page's code ahead of time (used by AdminApp).
export default function lazyWithRetry(importer) {
  const Page = lazy(() =>
    importer()
      .then(mod => {
        try { sessionStorage.removeItem(RELOAD_FLAG) } catch (_) {}
        return mod
      })
      .catch(err => {
        let alreadyReloaded = false
        try { alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG) === '1' } catch (_) {}
        if (!alreadyReloaded) {
          try { sessionStorage.setItem(RELOAD_FLAG, '1') } catch (_) {}
          window.location.reload()
          return new Promise(() => {})
        }
        throw err
      })
  )
  Page.preload = () => { importer().catch(() => {}) }
  return Page
}
