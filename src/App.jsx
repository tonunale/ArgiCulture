import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import ExplorePage from './pages/ExplorePage'
import RegionPage from './pages/RegionPage'
import CropPage from './pages/CropPage'
import StaplesPage from './pages/StaplesPage'
import ContactPage from './pages/ContactPage'

const rawBase = import.meta.env.BASE_URL || '/'
const routerBasename =
  rawBase === '/' ? undefined : rawBase.replace(/\/$/, '')

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />

            <Route
              path="explore"
              element={
                <ProtectedRoute>
                  <ExplorePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="explore/:regionId"
              element={
                <ProtectedRoute>
                  <RegionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="explore/:regionId/crops/:cropId"
              element={
                <ProtectedRoute>
                  <CropPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="staples"
              element={
                <ProtectedRoute>
                  <StaplesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="contact"
              element={
                <ProtectedRoute>
                  <ContactPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
