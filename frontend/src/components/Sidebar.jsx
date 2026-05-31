import React from 'react';
import { NavLink } from 'react-router-dom';

export const Sidebar = () => {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">
        <img
          alt="DrenaCruz Logo"
          className="brand-logo-img"
          src="https://lh3.googleusercontent.com/aida/ADBb0uiXBTgNFOoI87p6NKhtC0fxZpEpg1tbbqI2xAtXxD2-J93zxoh_PGtaOuz8SPwmI7C7Na0fip83Tq_A3-habWL02wYuKHXnXcOuKGzrMdyUFXjnokWnSqZeypK_IX_yM0Zu7kJvIYL7VNhQznCgt0lOqZEiZdzKDdk4R0bp1Kwb8aekyb1wmVntMGcfJqeQzvEwJsB5lMzY_pdfhEYTryRsxuvGoDh92FJ1aCF-7pslwVWPyLrxdvLwmn8A"
        />
        <span className="brand-title">DrenaCruz AI</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">dashboard</span>
          <span className="nav-label">Panel Control</span>
        </NavLink>

        <NavLink to="/dashboard/mapa-riesgo" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">tsunami</span>
          <span className="nav-label">Mapa Riesgo</span>
        </NavLink>

        <NavLink to="/dashboard/canales" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">water_damage</span>
          <span className="nav-label">Canales</span>
        </NavLink>

        <NavLink to="/dashboard/reportes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">list_alt</span>
          <span className="nav-label">Reportes</span>
        </NavLink>

        <NavLink to="/dashboard/operarios" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">engineering</span>
          <span className="nav-label">Operarios</span>
        </NavLink>

        <NavLink to="/dashboard/agente" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="nav-label">Agente IA</span>
        </NavLink>

        <NavLink to="/dashboard/informes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">description</span>
          <span className="nav-label">Informes</span>
        </NavLink>

        <NavLink to="/dashboard/impacto" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">show_chart</span>
          <span className="nav-label">Impacto</span>
        </NavLink>

        <NavLink to="/dashboard/ajustes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">settings</span>
          <span className="nav-label">Ajustes</span>
        </NavLink>
      </nav>

      <div className="sidebar-action">
        <button className="btn-primary w-full">Nuevo Operativo</button>
      </div>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">
            <img
              alt="Admin Avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5hxK7VL6Ggtx9znvfQXynN8GfjTIXaiKlYcQ9dImYNNc__la3HMCEae4B9cg2Mv43VdrcrpN7z6h4_woxdvxwQj5OhhHpA3dyzeifAr50J1VDU0OJ3jQ01Rv-0zIDfXhMn0sQZi4UTsLBtSFsmrn0BkbVUzznaO6sWfaG5bczDDWu8fPXVvnymqyWHQrdz7fWkRotX1ei_nyEcWkMp4POOsFiO_17eGHq9eUjEyFxqYmX8eduaM05xxgOSGTq3b1Ks-Ltzz0Mtpxc"
            />
          </div>
          <div className="user-info">
            <p className="user-name">Admin Ops</p>
            <p className="user-location">Santa Cruz, BO</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
