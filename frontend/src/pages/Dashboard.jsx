import React, { useState } from 'react'
import toast from 'react-hot-toast'
import {
  LogOut,
  User,
  ShieldAlert,
  Compass,
  FileSpreadsheet,
  AlertTriangle,
  FolderLock,
  Grid,
  CheckCircle,
  HelpCircle
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

export const Dashboard = () => {
  const { operator, logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  // Manejar el cierre de sesión seguro
  const handleLogout = async () => {
    setLoggingOut(true)
    const toastId = toast.loading('Cerrando sesión de forma segura...')
    try {
      await logout()
      toast.success('Sesión finalizada. ¡Hasta luego!', { id: toastId })
    } catch (e) {
      toast.error('Error al intentar cerrar sesión.', { id: toastId })
    } finally {
      setLoggingOut(false)
    }
  }

  // Obtener fecha actual en formato legible en español
  const getFormattedDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return new Date().toLocaleDateString('es-ES', options)
  }

  return (
    <div className="dashboard-layout animate-fade-in">
      {/* 1. AppShell: Sidebar Izquierda (Desktop) */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <Compass size={24} />
          </div>
          <div className="brand-info">
            <h2>DrenaCruz AI</h2>
            <span>Operador Municipal</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-item active">
            <Grid size={18} />
            <span>Dashboard</span>
          </a>
          <a href="#triage" className="nav-item disabled" onClick={(e) => { e.preventDefault(); toast('Panel de Triage próximamente en la siguiente fase.', { icon: '📋' }); }}>
            <FileSpreadsheet size={18} />
            <span>Triage</span>
            <span className="badge-soon">Fase 2</span>
          </a>
          <a href="#mapa" className="nav-item disabled" onClick={(e) => { e.preventDefault(); toast('Mapa de Calor próximamente en la siguiente fase.', { icon: '🗺️' }); }}>
            <ShieldAlert size={18} />
            <span>Mapa Activo</span>
            <span className="badge-soon">Fase 2</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>GDG Santa Cruz Hackathon</p>
          <span>v3.0.0 (Fase 1 completada)</span>
        </div>
      </aside>

      {/* 2. Área de Contenido Principal */}
      <div className="dashboard-main">
        {/* Top Bar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <span className="current-date">{getFormattedDate()}</span>
          </div>
          <div className="topbar-right">
            <div className="operator-profile-snippet">
              <div className="operator-avatar">
                <User size={18} />
              </div>
              <div className="operator-meta">
                <span className="operator-name-top">{operator?.full_name}</span>
                <span className="operator-role-badge">Activo</span>
              </div>
            </div>
          </div>
        </header>

        {/* Contenido del Dashboard */}
        <main className="dashboard-content">
          <div className="welcome-banner">
            <h1>¡Bienvenido al Panel Operativo!</h1>
            <p>
              Has iniciado sesión correctamente como miembro autorizado del equipo técnico de gestión de inundaciones de Santa Cruz de la Sierra.
            </p>
          </div>

          <div className="dashboard-grid">
            {/* Tarjeta de Información del Operador */}
            <div className="stats-card profile-card">
              <div className="card-header">
                <h3>Perfil de Operador Autorizado</h3>
                <FolderLock size={20} className="header-icon" />
              </div>
              <div className="card-body">
                <div className="profile-detail">
                  <span className="detail-label">Nombre Completo</span>
                  <span className="detail-value">{operator?.full_name}</span>
                </div>
                <div className="profile-detail">
                  <span className="detail-label">Credencial Municipal (Badge ID)</span>
                  <span className="detail-value badge-value">
                    {operator?.badge_id || 'Sin legajo registrado'}
                  </span>
                </div>
                <div className="profile-detail">
                  <span className="detail-label">Nivel de Acceso</span>
                  <span className="detail-value access-level-value">Operador de Triage</span>
                </div>
                <div className="profile-detail">
                  <span className="detail-label">Fecha de Alta en Sistema</span>
                  <span className="detail-value">
                    {operator?.created_at ? new Date(operator.created_at).toLocaleDateString('es-ES') : '-'}
                  </span>
                </div>

                <div className="status-indicator">
                  <div className="dot active"></div>
                  <span>Sesión segura validada mediante Supabase Auth</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn-logout"
                  disabled={loggingOut}
                >
                  <LogOut size={16} />
                  <span>{loggingOut ? 'Cerrando sesión...' : 'Cerrar Sesión Segura'}</span>
                </button>
              </div>
            </div>

            {/* Tarjeta Informativa de Siguiente Fase */}
            <div className="stats-card info-card">
              <div className="card-header">
                <h3>Próximos Módulos del Sistema</h3>
                <AlertTriangle size={20} className="header-icon warning-icon" />
              </div>
              <div className="card-body">
                <p className="phase-intro">
                  El backend ya se encuentra completamente configurado y conectado. En la siguiente fase integraremos:
                </p>
                <ul className="todo-list">
                  <li>
                    <CheckCircle size={16} className="checked-icon" />
                    <strong>Triage de Reportes:</strong> Visualización ordenada por nivel de riesgo (Rojo/Amarillo/Verde) con imágenes analizadas por Gemini 1.5 Flash.
                  </li>
                  <li>
                    <CheckCircle size={16} className="checked-icon" />
                    <strong>Mapa de Calor Integrado:</strong> Geolocalización en tiempo real de cuadrillas de limpieza preventiva.
                  </li>
                  <li>
                    <CheckCircle size={16} className="checked-icon" />
                    <strong>Acción de Cierre:</strong> Marcado de canales limpios para limpiar el mapa ciudadano en tiempo real.
                  </li>
                </ul>
                <div className="civic-tech-footer">
                  <HelpCircle size={16} />
                  <span>DrenaCruz AI — Prevención activa y proactiva de inundaciones.</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
