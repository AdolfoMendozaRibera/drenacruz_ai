import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapaRiesgo.css';

// Fix para los iconos por defecto de Leaflet si no se usan custom markers
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// ================================================================
//  DATOS DE PRUEBA (MOCKS)
// ================================================================

// Centro de Santa Cruz de la Sierra
const CENTRO_SCZ = [-17.7833, -63.1821];

const MOCK_ZONAS_INUNDACION = [
  { id: 1, lat: -17.7733, lng: -63.1721, nivel: 'alto', radio: 800 },
  { id: 2, lat: -17.7950, lng: -63.1900, nivel: 'critico', radio: 1200 },
  { id: 3, lat: -17.7600, lng: -63.1950, nivel: 'medio', radio: 600 },
];

const MOCK_PUNTOS_CANAL = [
  { id: 'CAN-001', lat: -17.7950, lng: -63.1900, nivel: 'critico', nombre: 'Canal Av. Beni 5to anillo', actualizado: 'hace 5 min' },
  { id: 'CAN-002', lat: -17.7733, lng: -63.1721, nivel: 'alto', nombre: 'Canal Isuto 3er anillo', actualizado: 'hace 12 min' },
];

// ================================================================
//  SUBCOMPONENTES (Atomic Design)
// ================================================================

/**
 * Crea un icono HTML personalizado para Leaflet basado en el nivel de riesgo.
 */
const crearIconoRiesgo = (nivel) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div class="riesgo-marker ${nivel}"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

const PanelFiltros = () => (
  <div className="mapa-riesgo-panel panel-filtros">
    <h3>
      <span className="material-symbols-outlined">layers</span>
      Capas y Filtros
    </h3>
    <div className="filtros-lista">
      <label className="filtro-item">
        <span>Reportes ciudadanos</span>
        <input type="checkbox" defaultChecked />
      </label>
      <label className="filtro-item">
        <span>Canales</span>
        <input type="checkbox" defaultChecked />
      </label>
      <label className="filtro-item">
        <span className="active">Riesgo por zona</span>
        <input type="checkbox" defaultChecked />
      </label>
      <label className="filtro-item">
        <span>Lluvia prevista</span>
        <input type="checkbox" />
      </label>
      <label className="filtro-item">
        <span>Tareas en curso</span>
        <input type="checkbox" />
      </label>
    </div>

    <hr className="panel-separador" />

    <div className="filtros-lista">
      <div className="select-group">
        <label>Nivel de Riesgo</label>
        <select defaultValue="Todos los niveles">
          <option>Todos los niveles</option>
          <option>Crítico (Acción Inmediata)</option>
          <option>Alto (Priorizar)</option>
          <option>Medio (Monitoreo)</option>
          <option>Bajo (Normal)</option>
        </select>
      </div>
      <div className="select-group">
        <label>Obstrucción</label>
        <select defaultValue="Cualquier tipo">
          <option>Cualquier tipo</option>
          <option>Basura acumulada</option>
          <option>Sedimento / Arena</option>
          <option>Maleza densa</option>
        </select>
      </div>
    </div>
  </div>
);

const MinicardEstadisticas = () => (
  <div className="mapa-riesgo-panel panel-estadisticas">
    <div className="stat-box">
      <p className="stat-label">Incidentes</p>
      <p className="stat-value high">24</p>
    </div>
    <div className="stat-box">
      <p className="stat-label">Alertas</p>
      <p className="stat-value critical">03</p>
    </div>
  </div>
);

const PanelDetalle = ({ punto, onClose }) => {
  if (!punto) return null;

  return (
    <div className="mapa-riesgo-panel panel-detalle">
      <div className="detalle-header">
        <div className="detalle-header-top">
          <h2>{punto.nombre}</h2>
          <button className="close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="detalle-status">
          <div className={`status-badge ${punto.nivel}`}>
            <span className={`status-dot ${punto.nivel}`}></span>
            {punto.nivel} 89
          </div>
          <span className="time">Actualizado {punto.actualizado}</span>
        </div>
      </div>

      <div className="detalle-content">
        <div>
          <h4 className="seccion-titulo">Causas identificadas</h4>
          <div className="causa-item riesgo">
            <span className="material-symbols-outlined">delete</span>
            <div className="causa-textos">
              <p className="titulo">Basura acumulada</p>
              <p className="desc">Nivel de obstrucción: 75%</p>
            </div>
          </div>
          <div className="causa-item info">
            <span className="material-symbols-outlined">cloudy_snowing</span>
            <div className="causa-textos">
              <p className="titulo">Lluvia prevista</p>
              <p className="desc">Intensidad: 45mm en 2h</p>
            </div>
          </div>
        </div>

        <div className="estadisticas-grid">
          <div className="stat-card">
            <div className="stat-card-header">
              <span className="material-symbols-outlined">forum</span>
              <p>Reportes</p>
            </div>
            <p className="stat-card-val">8</p>
            <p className="stat-card-sub turquesa">+3 en la última hora</p>
          </div>
          <div className="stat-card">
            <div className="stat-card-header">
              <span className="material-symbols-outlined">water_drop</span>
              <p>Nivel Agua</p>
            </div>
            <p className="stat-card-val">1.2m</p>
            <p className="stat-card-sub alto">Capacidad 80%</p>
          </div>
        </div>

        <div>
          <h4 className="seccion-titulo">Evidencia reciente</h4>
          <div className="evidencia-grid">
            <div className="evidencia-img">
              <img src="https://images.unsplash.com/photo-1596568359550-93c3c73fc76e?auto=format&fit=crop&q=80&w=200&h=200" alt="Basura" />
            </div>
            <div className="evidencia-img">
              <img src="https://images.unsplash.com/photo-1605252815610-d02ce3f73cd6?auto=format&fit=crop&q=80&w=200&h=200" alt="Canal" />
            </div>
          </div>
        </div>
      </div>

      <div className="detalle-footer">
        <button className="btn-primary">
          Crear tarea operativa
        </button>
        <div className="btn-grid">
          <button className="btn-outline">
            Ver detalle
          </button>
          <button className="btn-danger-outline">
            Emitir alerta
          </button>
        </div>
      </div>
    </div>
  );
};

const LeyendaRiesgo = () => (
  <div className="panel-leyenda">
    <div className="leyenda-item">
      <div className="leyenda-color bajo"></div>
      <span>Normal</span>
    </div>
    <div className="leyenda-item">
      <div className="leyenda-color medio"></div>
      <span>Medio</span>
    </div>
    <div className="leyenda-item">
      <div className="leyenda-color alto"></div>
      <span>Alto</span>
    </div>
    <div className="leyenda-item">
      <div className="leyenda-color critico"></div>
      <span>Crítico</span>
    </div>
  </div>
);

const ControlesMapa = () => {
  const map = useMap();

  const handleZoomIn = () => map.zoomIn();
  const handleZoomOut = () => map.zoomOut();
  const handleMyLocation = () => map.flyTo(CENTRO_SCZ, 13);

  return (
    <div className="map-controls">
      <button className="map-control-btn" onClick={handleZoomIn}>
        <span className="material-symbols-outlined">add</span>
      </button>
      <button className="map-control-btn" onClick={handleZoomOut}>
        <span className="material-symbols-outlined">remove</span>
      </button>
      <button className="map-control-btn my-loc" onClick={handleMyLocation}>
        <span className="material-symbols-outlined fill-icon">my_location</span>
      </button>
    </div>
  );
};

// ================================================================
//  COMPONENTE PRINCIPAL
// ================================================================

export const MapaRiesgo = () => {
  const [puntoSeleccionado, setPuntoSeleccionado] = useState(null);

  const getColorRiesgo = (nivel) => {
    switch(nivel) {
      case 'critico': return '#DC2626';
      case 'alto': return '#EF4444';
      case 'medio': return '#F59E0B';
      default: return '#22C55E';
    }
  };

  return (
    <section className="mapa-riesgo-container">
      
      {/* CAPA DE MAPA (Leaflet) */}
      <div className="mapa-riesgo-map">
        <MapContainer 
          center={CENTRO_SCZ} 
          zoom={13} 
          style={{ width: '100%', height: '100%' }}
          zoomControl={false} // Desactivamos el por defecto para usar los custom
        >
          {/* Base Map (Estilo limpio) */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          
          {/* Zonas de Inundación (Círculos de calor) */}
          {MOCK_ZONAS_INUNDACION.map((zona) => (
            <Circle
              key={`zona-${zona.id}`}
              center={[zona.lat, zona.lng]}
              radius={zona.radio}
              pathOptions={{
                color: getColorRiesgo(zona.nivel),
                fillColor: getColorRiesgo(zona.nivel),
                fillOpacity: 0.2,
                weight: 0
              }}
            />
          ))}

          {/* Puntos Críticos (Marcadores Animados) */}
          {MOCK_PUNTOS_CANAL.map((punto) => (
            <Marker
              key={punto.id}
              position={[punto.lat, punto.lng]}
              icon={crearIconoRiesgo(punto.nivel)}
              eventHandlers={{
                click: () => setPuntoSeleccionado(punto),
              }}
            />
          ))}

          <ControlesMapa />
        </MapContainer>
      </div>

      <div className="map-gradient-overlay"></div>

      {/* UI FLOTANTE */}
      <PanelFiltros />
      <MinicardEstadisticas />
      <PanelDetalle punto={puntoSeleccionado} onClose={() => setPuntoSeleccionado(null)} />
      <LeyendaRiesgo />

    </section>
  );
};
