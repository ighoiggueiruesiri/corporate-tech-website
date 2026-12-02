import PWAInstallBanner from './components/PWAInstallBanner.jsx'

// ✅ NEW: replaces the old <Layout> that relied on the router's <Outlet />.
export default function AppShell({ Component }) {
  return (
    <>
      <PWAInstallBanner />
      <Component />
    </>
  )
}
