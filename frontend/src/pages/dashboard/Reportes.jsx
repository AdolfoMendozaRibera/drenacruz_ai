import React, { useState, useEffect, useCallback } from 'react'
import { createClient } from '@supabase/supabase-js'
import './Reportes.css'

// ─── Supabase ─────────────────────────────────────────────────────────────────
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getRisk = (score) => {
  if (score === null || score === undefined) return { label: 'Sin datos', cls: 'slate', icon: 'help' }
  if (score >= 85) return { label: 'Crítico', cls: 'red', icon: 'emergency' }
  if (score >= 65) return { label: 'Alto', cls: 'red', icon: 'warning' }
  if (score >= 40) return { label: 'Medio', cls: 'amber', icon: 'info' }
  return { label: 'Bajo', cls: 'green', icon: 'check_circle' }
}

const getStatus = (status) => {
  const map = {
    pending: { label: 'Pendiente', cls: 'amber', icon: 'schedule' },
    in_progress: { label: 'En proceso', cls: 'blue', icon: 'engineering' },
    resolved: { label: 'Resuelto', cls: 'green', icon: 'check_circle' },
    rejected: { label: 'Rechazado', cls: 'slate', icon: 'cancel' },
  }
  return map[status] || { label: status || 'Desconocido', cls: 'slate', icon: 'help' }
}

const fmtDate = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('es-BO', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

const shortId = (uuid) => uuid ? `DRC-${uuid.slice(0, 8).toUpperCase()}` : '—'

// ─── Badge ────────────────────────────────────────────────────────────────────
const Badge = ({ cls, icon, label, sm }) => (
  <span className={`badge${sm ? ' badge-sm' : ''} badge-${cls}`}>
    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
    {label}
  </span>
)

// ─── Skeleton ─────────────────────────────────────────────────────────────────
const SkeletonRow = () => (
  <tr className="skeleton-row">
    {[...Array(7)].map((_, i) => (
      <td key={i}><div className="skeleton-cell" /></td>
    ))}
  </tr>
)

// ─── Modal de Detalle ─────────────────────────────────────────────────────────
const DetailModal = ({ report, onClose }) => {
  const risk = getRisk(report.risk_score)
  const status = getStatus(report.status)

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">

        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-left">
            <div className="modal-breadcrumb">
              <span>Reportes</span>
              <span className="material-symbols-outlined">chevron_right</span>
              <span style={{ color: '#0F172A', fontWeight: 600, fontFamily: 'monospace' }}>{shortId(report.id)}</span>
            </div>
            <h2 className="modal-title">{report.category || 'Reporte Ciudadano'}</h2>
            {report.ai_description && <p className="modal-ai-desc">{report.ai_description}</p>}
          </div>
          <div className="modal-header-right">
            <Badge cls={risk.cls} icon={risk.icon} label={`Riesgo ${risk.label}`} />
            <button className="btn-close-modal" onClick={onClose}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">

          {/* Columna izquierda */}
          <div>
            {/* Foto */}
            {report.photo_url ? (
              <div className="modal-photo-wrapper">
                <img src={report.photo_url} alt="Foto del reporte" />
                <div className="modal-photo-overlay">
                  <div>
                    <p>Foto enviada por el ciudadano</p>
                    <h4>{report.category || 'Incidente reportado'}</h4>
                  </div>
                </div>
              </div>
            ) : (
              <div className="modal-photo-empty">
                <span className="material-symbols-outlined">image_not_supported</span>
                <p>Sin foto adjunta</p>
              </div>
            )}

            {/* Mini mapa */}
            {report.latitude && report.longitude && (
              <div className="modal-map-section">
                <div className="modal-map-label">
                  <span className="material-symbols-outlined">map</span>
                  Ubicación GPS
                </div>
                <div className="modal-map-frame">
                  <iframe
                    title="Mapa"
                    src={`https://maps.google.com/maps?q=${report.latitude},${report.longitude}&z=15&output=embed`}
                    loading="lazy"
                  />
                  <div className="modal-map-gps">
                    GPS: {Number(report.latitude).toFixed(6)}, {Number(report.longitude).toFixed(6)}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Columna derecha */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Info general */}
            <div className="modal-info-card">
              <p className="modal-info-card-title">Información General</p>

              <div className="info-row-person">
                <div className="info-avatar">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div>
                  <p className="info-person-label">Informado por</p>
                  <p className="info-person-name">
                    {report.reported_by ? `ID: ${report.reported_by.slice(0, 8)}...` : 'Vecino anónimo'}
                  </p>
                </div>
              </div>

              <div className="info-grid">
                <div>
                  <p className="info-field-label">Fecha</p>
                  <p className="info-field-value">{fmtDate(report.created_at)}</p>
                </div>
                <div>
                  <p className="info-field-label">ID Reporte</p>
                  <p className="info-field-value mono">{shortId(report.id)}</p>
                </div>
              </div>

              {report.latitude && report.longitude && (
                <div className="info-location">
                  <span className="material-symbols-outlined">location_on</span>
                  {Number(report.latitude).toFixed(5)}, {Number(report.longitude).toFixed(5)}
                </div>
              )}

              {(report.category || report.risk_score !== null) && (
                <div className="info-ia-box">
                  <div>
                    <p className="info-ia-label">Categoría IA</p>
                    <p className="info-ia-value">{report.category || '—'}</p>
                  </div>
                  {report.risk_score != null && (
                    <div>
                      <p className="info-ia-score">Score</p>
                      <p className="info-ia-score-val">{report.risk_score}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Panel riesgo */}
            <div className={`modal-risk-panel ${risk.cls}`}>
              <div className="risk-panel-row">
                <span className={`risk-panel-label ${risk.cls}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{risk.icon}</span>
                  Riesgo: {risk.label}
                </span>
                <Badge cls={status.cls} icon={status.icon} label={status.label} sm />
              </div>
              {report.ai_description && (
                <p className="risk-panel-desc">{report.ai_description}</p>
              )}
            </div>

            {/* Acciones */}
            <div className="modal-actions">
              <button className="btn-validar">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Validar reporte
              </button>
              <div className="actions-grid">
                {[
                  { icon: 'chat', label: 'Solicitar info' },
                  { icon: 'assignment', label: 'Crear tarea' },
                  { icon: 'link', label: 'Asociar canal' },
                  { icon: 'content_copy', label: 'Duplicado' },
                ].map((b) => (
                  <button key={b.label} className="btn-action-secondary">
                    <span className="material-symbols-outlined">{b.icon}</span>
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────
export const Reportes = () => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterRisk, setFilterRisk] = useState('all')
  const [selectedReport, setSelectedReport] = useState(null)

  const fetchReports = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      let q = supabase.from('reports').select('*').order('created_at', { ascending: false })
      if (filterStatus !== 'all') q = q.eq('status', filterStatus)
      if (filterRisk === 'critico') q = q.gte('risk_score', 85)
      else if (filterRisk === 'alto') q = q.gte('risk_score', 65).lt('risk_score', 85)
      else if (filterRisk === 'medio') q = q.gte('risk_score', 40).lt('risk_score', 65)
      else if (filterRisk === 'bajo') q = q.lt('risk_score', 40)
      const { data, error: err } = await q
      if (err) throw err
      setReports(data || [])
    } catch (e) {
      setError(e.message || 'Error al cargar reportes.')
    } finally {
      setLoading(false)
    }
  }, [filterStatus, filterRisk])

  useEffect(() => { fetchReports() }, [fetchReports])

  const filtered = reports.filter((r) => {
    const q = search.toLowerCase()
    return !q
      || shortId(r.id).toLowerCase().includes(q)
      || (r.category || '').toLowerCase().includes(q)
      || (r.ai_description || '').toLowerCase().includes(q)
      || (r.status || '').toLowerCase().includes(q)
  })

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    high: reports.filter(r => (r.risk_score ?? 0) >= 65).length,
    resolved: reports.filter(r => r.status === 'resolved').length,
  }

  const STATUSES = [
    { k: 'all', l: 'Todos' },
    { k: 'pending', l: 'Pendiente' },
    { k: 'in_progress', l: 'En proceso' },
    { k: 'resolved', l: 'Resuelto' },
    { k: 'rejected', l: 'Rechazado' },
  ]
  const RISKS = [
    { k: 'all', l: 'Todos' },
    { k: 'critico', l: 'Crítico' },
    { k: 'alto', l: 'Alto' },
    { k: 'medio', l: 'Medio' },
    { k: 'bajo', l: 'Bajo' },
  ]

  return (
    <div className="reportes-container">

      {/* Header */}
      <div className="reportes-header">
        <div>
          <div className="reportes-breadcrumb">
            <span className="link">Panel de Control</span>
            <span className="material-symbols-outlined">chevron_right</span>
            <span style={{ color: '#0F172A', fontWeight: 600 }}>Reportes Ciudadanos</span>
          </div>
          <h2 className="reportes-title">Reportes</h2>
          <p className="reportes-subtitle">Gestiona y valida los reportes enviados por ciudadanos.</p>
        </div>
        <button className="btn-refresh" onClick={fetchReports}>
          <span className="material-symbols-outlined">refresh</span>
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="reportes-stats-grid">
        {[
          { label: 'Total reportes', value: stats.total, icon: 'description', iconCls: 'blue' },
          { label: 'Pendientes', value: stats.pending, icon: 'schedule', iconCls: 'amber' },
          { label: 'Riesgo alto/crítico', value: stats.high, icon: 'warning', iconCls: 'red' },
          { label: 'Resueltos', value: stats.resolved, icon: 'check_circle', iconCls: 'green' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.iconCls}`}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
            </div>
            <div>
              <p className="stat-value">{loading ? '—' : s.value}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="reportes-filters">
        <div className="filter-search">
          <span className="material-symbols-outlined">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por ID, categoría, descripción..."
          />
        </div>
        <div className="filter-group">
          <span className="filter-label">Estado:</span>
          {STATUSES.map((s) => (
            <button
              key={s.k}
              className={`filter-btn${filterStatus === s.k ? ' active' : ''}`}
              onClick={() => setFilterStatus(s.k)}
            >{s.l}</button>
          ))}
        </div>
        <div className="filter-group">
          <span className="filter-label">Riesgo:</span>
          {RISKS.map((r) => (
            <button
              key={r.k}
              className={`filter-btn${filterRisk === r.k ? ' active' : ''}`}
              onClick={() => setFilterRisk(r.k)}
            >{r.l}</button>
          ))}
        </div>
      </div>

      {/* Tabla */}
      <div className="reportes-table-wrapper">
        <div className="table-scroll">
          <table className="reportes-table">
            <thead>
              <tr>
                {['Foto', 'ID Reporte', 'Categoría / IA', 'Estado', 'Riesgo', 'Fecha', 'Acción'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && [...Array(5)].map((_, i) => <SkeletonRow key={i} />)}

              {!loading && error && (
                <tr>
                  <td colSpan={7}>
                    <div className="error-state">
                      <span className="material-symbols-outlined">error</span>
                      <h3>Error al cargar reportes</h3>
                      <p>{error}</p>
                      <button className="btn-retry" onClick={fetchReports}>Reintentar</button>
                    </div>
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                      <h3>No hay reportes aún</h3>
                      <p>
                        {search || filterStatus !== 'all' || filterRisk !== 'all'
                          ? 'No se encontraron reportes con esos filtros.'
                          : 'Cuando los ciudadanos envíen reportes, aparecerán aquí.'}
                      </p>
                      {(search || filterStatus !== 'all' || filterRisk !== 'all') && (
                        <button className="btn-clear" onClick={() => { setSearch(''); setFilterStatus('all'); setFilterRisk('all') }}>
                          Limpiar filtros
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.map((report) => {
                const risk = getRisk(report.risk_score)
                const status = getStatus(report.status)
                return (
                  <tr key={report.id} onClick={() => setSelectedReport(report)}>
                    <td className="td-photo">
                      {report.photo_url
                        ? <img src={report.photo_url} alt="Reporte" />
                        : <div className="td-photo-placeholder"><span className="material-symbols-outlined">image_not_supported</span></div>
                      }
                    </td>
                    <td>
                      <p className="td-id-code">{shortId(report.id)}</p>
                      {report.latitude && report.longitude && (
                        <p className="td-id-coords">
                          <span className="material-symbols-outlined">location_on</span>
                          {Number(report.latitude).toFixed(4)}, {Number(report.longitude).toFixed(4)}
                        </p>
                      )}
                    </td>
                    <td>
                      <p className="td-category-name">{report.category || '—'}</p>
                      {report.ai_description && (
                        <p className="td-category-desc">{report.ai_description}</p>
                      )}
                    </td>
                    <td><Badge cls={status.cls} icon={status.icon} label={status.label} sm /></td>
                    <td>
                      <Badge cls={risk.cls} icon={risk.icon} label={risk.label} sm />
                      {report.risk_score != null && (
                        <span className="risk-score">{report.risk_score}</span>
                      )}
                    </td>
                    <td>
                      <p className="td-date">{fmtDate(report.created_at)}</p>
                      {report.cleaned_at && (
                        <p className="td-cleaned">
                          <span className="material-symbols-outlined">check</span>
                          Limpiado {fmtDate(report.cleaned_at)}
                        </p>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn-ver-detalle"
                        onClick={(e) => { e.stopPropagation(); setSelectedReport(report) }}
                      >
                        <span className="material-symbols-outlined">open_in_new</span>
                        Ver detalle
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {!loading && !error && filtered.length > 0 && (
          <div className="table-footer">
            <p>Mostrando <strong>{filtered.length}</strong> de <strong>{reports.length}</strong> reportes</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedReport && (
        <DetailModal report={selectedReport} onClose={() => setSelectedReport(null)} />
      )}
    </div>
  )
}