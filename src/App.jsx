import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PWAInstallBanner from './components/PWAInstallBanner.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Portfolio from './pages/Portfolio.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <PWAInstallBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
