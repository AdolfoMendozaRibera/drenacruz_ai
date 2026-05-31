import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const ProtectedRoute = ({ children }) => {
  const { operator, loading } = useAuth()

  // Pantalla de Carga Premium (Alineada con los 4 estados del SRS)
  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingCard}>
          <div className="spinner" style={styles.spinnerOverride}></div>
          <p style={styles.loadingText}>Verificando credenciales municipales...</p>
        </div>
      </div>
    )
  }

  // Si no está logueado o no es un operador válido, redirigir al Login
  if (!operator) {
    return <Navigate to="/login" replace />
  }

  // Si pasa todas las validaciones de seguridad, muestra el componente hijo
  return children
}

// Estilos Vanilla CSS embebidos para la pantalla de carga de protección de rutas
const styles = {
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#F8FAFC',
  },
  loadingCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: '2rem 3rem',
    borderRadius: '12px',
    boxShadow: '0 10px 15px -3px rgba(15, 23, 42, 0.05)',
    border: '1px solid #E2E8F0',
  },
  spinnerOverride: {
    borderTopColor: '#0B5CAD',
    borderLeftColor: 'rgba(11, 92, 173, 0.2)',
    borderRightColor: 'rgba(11, 92, 173, 0.2)',
    borderBottomColor: 'rgba(11, 92, 173, 0.2)',
    width: '40px',
    height: '40px',
    borderWidth: '3px',
    marginBottom: '1.5rem',
  },
  loadingText: {
    color: '#0F172A',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '1rem',
    textAlign: 'center',
  }
}
