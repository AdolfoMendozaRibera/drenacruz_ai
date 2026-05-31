import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from '../components/Sidebar';
import './DashboardLayout.css';

export const DashboardLayout = () => {
  const { operator, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    const toastId = toast.loading('Cerrando sesión de forma segura...');
    try {
      await logout();
      toast.success('Sesión finalizada. ¡Hasta luego!', { id: toastId });
    } catch (e) {
      toast.error('Error al intentar cerrar sesión.', { id: toastId });
    } finally {
      setLoggingOut(false);
    }
  };

  const getFormattedDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('es-ES', options);
  };

  return (
    <div className="dashboard-app-layout">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="dashboard-main-content">
        {/* TOP BAR */}
        <header className="dashboard-topbar">
          <div className="topbar-search">
            <span className="material-symbols-outlined search-icon">search</span>
            <input 
              className="search-input" 
              placeholder="Buscar canales, reportes o zonas..." 
              type="text"
            />
          </div>
          
          <div className="topbar-actions">
            <div className="weather-badge">
              <span className="material-symbols-outlined weather-icon">cloud</span>
              <span className="weather-text">Lluvia prevista 18:00</span>
            </div>
            
            <div className="date-display">
              <p className="date-text">{getFormattedDate()}</p>
            </div>
            
            <div className="user-actions">
              <button className="action-btn">
                <span className="material-symbols-outlined">notifications</span>
                <span className="notification-dot"></span>
              </button>
              <button onClick={handleLogout} className="action-btn logout-btn" title="Cerrar sesión">
                <span className="material-symbols-outlined">logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* OUTLET FOR CHILD ROUTES */}
        <div className="dashboard-page-content">
          <Outlet />
        </div>
      </main>

      {/* MOBILE NAVIGATION */}
      <nav className="mobile-bottom-nav">
        <a className="mobile-nav-item active" href="/dashboard">
          <span className="material-symbols-outlined">home</span>
          <span className="mobile-nav-label">Inicio</span>
        </a>
        <a className="mobile-nav-item" href="/dashboard/mapa-riesgo">
          <span className="material-symbols-outlined">tsunami</span>
          <span className="mobile-nav-label">Mapa</span>
        </a>
        <a className="mobile-nav-item" href="/dashboard/reportes">
          <span className="material-symbols-outlined">add_a_photo</span>
          <span className="mobile-nav-label">Reportar</span>
        </a>
        <button onClick={handleLogout} className="mobile-nav-item logout">
          <span className="material-symbols-outlined">logout</span>
          <span className="mobile-nav-label">Salir</span>
        </button>
      </nav>
    </div>
  );
};
