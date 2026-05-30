import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { LoadingOverlay } from './components/Layout'
import { Toast } from './components/Toast'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import FeedPage from './pages/FeedPage'
import ProfilePage from './pages/ProfilePage'
import IdentifyPage from './pages/IdentifyPage'
import CritterDetailPage from './pages/CritterDetailPage'
import LeaderboardPage from './pages/LeaderboardPage'

function AppRoutes() {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      <LoadingOverlay show={loading} />
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/identify" element={<IdentifyPage />} />
        <Route path="/critter/:id" element={<CritterDetailPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <AppProvider>
        <BrowserRouter>
          <AppRoutes />
          <Toast />
        </BrowserRouter>
      </AppProvider>
    </div>
  )
}
