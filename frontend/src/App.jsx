import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Login } from './pages/Login'
import { DashboardLayout } from './pages/DashboardLayout'
import { DashboardOverview } from './pages/dashboard/DashboardOverview'

// Skeletons
import { MapaRiesgo } from './pages/dashboard/MapaRiesgo'
import { Canales } from './pages/dashboard/Canales'
import { Reportes } from './pages/dashboard/Reportes'
import { Operarios } from './pages/dashboard/Operarios'
import { AgenteIA } from './pages/dashboard/AgenteIA'
import { Informes } from './pages/dashboard/Informes'
import { Impacto } from './pages/dashboard/Impacto'
import { Ajustes } from './pages/dashboard/Ajustes'

export const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            style: {
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '0.9rem',
              fontWeight: 600,
              borderRadius: '8px',
              padding: '12px 18px',
              boxShadow: '0 10px 15px -3px rgba(15, 23, 42, 0.08)',
              border: '1px solid #E2E8F0',
            },
            success: {
              iconTheme: {
                primary: '#22C55E',
                secondary: '#FFFFFF',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#FFFFFF',
              },
            },
          }}
        />

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {/* Rutas Hijas de Dashboard */}
            <Route index element={<DashboardOverview />} />
            <Route path="mapa-riesgo" element={<MapaRiesgo />} />
            <Route path="canales" element={<Canales />} />
            <Route path="reportes" element={<Reportes />} />
            <Route path="operarios" element={<Operarios />} />
            <Route path="agente" element={<AgenteIA />} />
            <Route path="informes" element={<Informes />} />
            <Route path="impacto" element={<Impacto />} />
            <Route path="ajustes" element={<Ajustes />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
export default App
