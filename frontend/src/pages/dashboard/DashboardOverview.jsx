import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../Dashboard.css'; // Mantenemos el CSS original pero actualizado

// Coordenadas para Santa Cruz de la Sierra
const mapCenter = [-17.7833, -63.1821];

export const DashboardOverview = () => {
  return (
    <div className="dashboard-overview-container animate-fade-in">
      {/* KPI CARDS */}
      <section className="kpi-grid">
        <div className="kpi-card group">
          <div className="kpi-header">
            <div className="kpi-icon bg-red-soft text-critical">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <span className="kpi-badge badge-critical">Crítico</span>
          </div>
          <p className="kpi-label">Canales en riesgo alto</p>
          <div className="kpi-value-container">
            <h3 className="kpi-value">3</h3>
            <span className="kpi-trend trend-up">
              <span className="material-symbols-outlined icon-small">trending_up</span> +1
            </span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon bg-blue-soft text-primary">
              <span className="material-symbols-outlined">rate_review</span>
            </div>
          </div>
          <p className="kpi-label">Reportes últimas 24h</p>
          <div className="kpi-value-container">
            <h3 className="kpi-value">12</h3>
            <span className="kpi-trend trend-down">
              <span className="material-symbols-outlined icon-small">trending_down</span> -4%
            </span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon bg-cyan-soft text-secondary">
              <span className="material-symbols-outlined">umbrella</span>
            </div>
          </div>
          <p className="kpi-label">Lluvia prevista</p>
          <div className="kpi-value-container">
            <h3 className="kpi-value">70%</h3>
            <span className="kpi-trend trend-neutral">Probabilidad</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon bg-amber-soft text-medium">
              <span className="material-symbols-outlined">assignment</span>
            </div>
          </div>
          <p className="kpi-label">Tareas pendientes</p>
          <div className="kpi-value-container">
            <h3 className="kpi-value">5</h3>
            <span className="kpi-trend trend-neutral">Activas</span>
          </div>
        </div>
      </section>

      {/* CENTRAL GRID: MAP & ALERTS */}
      <section className="main-grid">
        {/* MAP AREA */}
        <div className="map-container-wrapper">
          <div className="map-header">
            <div>
              <h2 className="section-title">Mapa de Calor Crítico</h2>
              <p className="section-subtitle">Santa Cruz de la Sierra - Monitoreo en Tiempo Real</p>
            </div>
            <button className="btn-link">
              <span className="material-symbols-outlined icon-small">open_in_full</span> Expandir mapa
            </button>
          </div>
          <div className="map-content">
            <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%', zIndex: 1 }}>
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              />
              {/* Pulse Points */}
              <CircleMarker 
                center={[-17.7733, -63.1721]} 
                radius={25} 
                pathOptions={{ color: '#DC2626', fillColor: '#EF4444', fillOpacity: 0.5, weight: 0 }}
                className="pulse-marker-critical"
              >
                <Tooltip>Av. Beni 5to anillo - Riesgo Crítico</Tooltip>
              </CircleMarker>

              <CircleMarker 
                center={[-17.8033, -63.1921]} 
                radius={15} 
                pathOptions={{ color: '#F59E0B', fillColor: '#F59E0B', fillOpacity: 0.5, weight: 0 }}
                className="pulse-marker-medium"
              >
                <Tooltip>Doble vía La Guardia - Riesgo Medio</Tooltip>
              </CircleMarker>
            </MapContainer>
            
            {/* Map Legend Overlay */}
            <div className="map-legend glass-panel">
              <p className="legend-title">Nivel de Riesgo</p>
              <div className="legend-items">
                <div className="legend-item">
                  <span className="legend-dot dot-critical"></span>
                  <span className="legend-label">Crítico</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot dot-medium"></span>
                  <span className="legend-label">Alto</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot dot-low"></span>
                  <span className="legend-label">Bajo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RECENT ALERTS */}
        <div className="alerts-container-wrapper">
          <div className="alerts-card">
            <div className="alerts-header">
              <h2 className="section-title">Alertas Recientes (IA)</h2>
              <p className="section-subtitle">Detección automática de incidentes</p>
            </div>
            <div className="alerts-list">
              {/* Alert 1 */}
              <div className="alert-item alert-critical">
                <span className="material-symbols-outlined icon-filled">warning</span>
                <div className="alert-content">
                  <p className="alert-title">Obstrucción 90% detectada</p>
                  <p className="alert-desc">Canal Av. Beni 5to anillo. Alta probabilidad de desborde.</p>
                  <span className="alert-time text-critical">HACE 12 MIN</span>
                </div>
              </div>
              {/* Alert 2 */}
              <div className="alert-item alert-medium">
                <span className="material-symbols-outlined icon-filled">analytics</span>
                <div className="alert-content">
                  <p className="alert-title">Reporte Ciudadano: Basura</p>
                  <p className="alert-desc">Doble vía La Guardia. Múltiples fotos confirmadas por IA.</p>
                  <span className="alert-time text-medium">HACE 45 MIN</span>
                </div>
              </div>
              {/* Alert 3 */}
              <div className="alert-item alert-neutral">
                <span className="material-symbols-outlined text-slate-400">sensors</span>
                <div className="alert-content">
                  <p className="alert-title">Sensor fuera de línea</p>
                  <p className="alert-desc">Zona Plan 3000. Posible vandalismo o falla eléctrica.</p>
                  <span className="alert-time text-muted">HACE 2 HORAS</span>
                </div>
              </div>
            </div>
            <div className="alerts-footer">
              <button className="btn-view-all">Ver todas las alertas</button>
            </div>
          </div>
        </div>
      </section>

      {/* RECOMMENDATION PANEL */}
      <section className="recommendation-panel">
        <div className="ai-icon-wrapper">
          <span className="material-symbols-outlined icon-filled ai-icon">psychology</span>
        </div>
        <div className="recommendation-content">
          <h4 className="recommendation-title">Recomendación IA del día</h4>
          <p className="recommendation-text">
            Priorizar limpieza en <strong>Canal Av. Beni 5to anillo</strong> y zona <strong>Doble vía La Guardia</strong>. 
            Ambos combinan reportes recientes, obstrucción visual alta y lluvia prevista.
          </p>
        </div>
        <div className="recommendation-actions">
          <button className="btn-outline">Preguntar al agente</button>
          <button className="btn-primary flex items-center gap-2">
            <span className="material-symbols-outlined icon-small">auto_graph</span> Generar informe
          </button>
        </div>
      </section>

      {/* PRIORITIES TABLE */}
      <section className="priorities-container">
        <div className="priorities-header">
          <h2 className="section-title">Top prioridades de limpieza</h2>
          <button className="btn-filter">
            <span className="material-symbols-outlined icon-small">filter_list</span> Filtrar tabla
          </button>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Canal</th>
                <th>Zona</th>
                <th>Riesgo IA</th>
                <th>Reportes</th>
                <th>Acción Recomendada</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr className="group">
                <td><div className="td-bold">Canal Av. Beni 5to anillo</div></td>
                <td className="td-muted">5to anillo</td>
                <td>
                  <span className="badge-risk bg-red-soft text-critical">
                    <span className="pulse-dot bg-critical animate-pulse"></span> ALTO 89
                  </span>
                </td>
                <td className="td-bold-number">8</td>
                <td><span className="td-action text-critical">Limpieza urgente</span></td>
                <td className="td-right">
                  <button className="btn-row-action"><span className="material-symbols-outlined">chevron_right</span></button>
                </td>
              </tr>
              <tr className="group">
                <td><div className="td-bold">Doble vía La Guardia</div></td>
                <td className="td-muted">La Guardia</td>
                <td>
                  <span className="badge-risk bg-red-soft text-critical">
                    <span className="pulse-dot bg-critical"></span> ALTO 84
                  </span>
                </td>
                <td className="td-bold-number">5</td>
                <td><span className="td-action text-critical">Inspección y limpieza</span></td>
                <td className="td-right">
                  <button className="btn-row-action"><span className="material-symbols-outlined">chevron_right</span></button>
                </td>
              </tr>
              <tr className="group">
                <td><div className="td-bold">Plan 3000 canal secundario</div></td>
                <td className="td-muted">Plan 3000</td>
                <td>
                  <span className="badge-risk bg-amber-soft text-medium">
                    <span className="pulse-dot bg-medium"></span> ALTO 76
                  </span>
                </td>
                <td className="td-bold-number">4</td>
                <td><span className="td-action text-medium">Retiro de maleza</span></td>
                <td className="td-right">
                  <button className="btn-row-action"><span className="material-symbols-outlined">chevron_right</span></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
