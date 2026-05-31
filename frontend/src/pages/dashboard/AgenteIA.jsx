import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import './AgenteIA.css';

// ================================================================
//  CONSTANTES
// ================================================================

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

const SUGERENCIAS_INICIALES = [
  '¿Qué canales debo atender primero hoy?',
  '¿Cuántos reportes críticos hay activos?',
  'Dame un resumen del estado del sistema',
  '¿Qué canales llegaron recientemente?',
];

// Botones de acción contextuales que se muestran en cada respuesta del agente.
// Por ahora son visuales (cursor: default), sin funcionalidad asociada.
const BOTONES_ACCION = [
  { label: 'Ver canal', icon: 'visibility', variant: 'default' },
  { label: 'Crear tarea', icon: 'add_task', variant: 'default' },
  { label: 'Generar informe', icon: 'description', variant: 'default' },
  { label: 'Emitir alerta', icon: 'warning', variant: 'danger' },
];

// ================================================================
//  SUB-COMPONENTES (Componentización Atómica)
// ================================================================

/**
 * Indicador animado de "el agente está pensando..."
 * Estado: Loading
 */
const TypingIndicator = () => (
  <div className="agente-ia-message model">
    <div className="message-avatar model-avatar">
      <span className="material-symbols-outlined">smart_toy</span>
    </div>
    <div className="typing-indicator">
      <span>Analizando datos del sistema</span>
      <div className="typing-dots">
        <div /><div /><div />
      </div>
    </div>
  </div>
);

/**
 * Burbuja de mensaje individual.
 * Renderiza Markdown para respuestas del agente y texto plano para el usuario.
 * Los botones de acción solo aparecen en respuestas del modelo.
 */
const MessageBubble = ({ mensaje }) => {
  const esModelo = mensaje.role === 'model';

  return (
    <div className={`agente-ia-message ${mensaje.role}`}>
      <div className={`message-avatar ${esModelo ? 'model-avatar' : 'user-avatar'}`}>
        <span className="material-symbols-outlined">
          {esModelo ? 'smart_toy' : 'person'}
        </span>
      </div>

      <div>
        <div className="message-bubble">
          {esModelo ? (
            <ReactMarkdown>{mensaje.content}</ReactMarkdown>
          ) : (
            <p>{mensaje.content}</p>
          )}
        </div>

        {/* Botones de acción contextuales — solo en respuestas del agente */}
        {esModelo && (
          <div className="message-actions">
            {BOTONES_ACCION.map((btn) => (
              <button
                key={btn.label}
                className={`action-btn ${btn.variant === 'danger' ? 'danger' : btn.variant === 'primary' ? 'primary' : ''}`}
                title="Funcionalidad disponible próximamente"
                disabled
              >
                <span className="material-symbols-outlined">{btn.icon}</span>
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Estado vacío: pantalla de bienvenida antes del primer mensaje.
 * Estado: Empty
 */
const WelcomeScreen = ({ onSugerenciaClick }) => (
  <div className="agente-ia-empty">
    <div className="agente-ia-empty-icon">
      <span className="material-symbols-outlined">smart_toy</span>
    </div>
    <h3>Agente IA de Prevención</h3>
    <p>
      Pregúntame sobre canales en riesgo, estadísticas del sistema
      o qué prioridades atender hoy.
    </p>
    <div className="agente-ia-suggestions">
      {SUGERENCIAS_INICIALES.map((sugerencia) => (
        <button
          key={sugerencia}
          className="suggestion-chip"
          onClick={() => onSugerenciaClick(sugerencia)}
        >
          {sugerencia}
        </button>
      ))}
    </div>
  </div>
);

// ================================================================
//  COMPONENTE PRINCIPAL
// ================================================================

export const AgenteIA = () => {
  // Estado de la conversación (historial de mensajes)
  const [mensajes, setMensajes] = useState([]);
  // Texto actual del input del operador
  const [inputTexto, setInputTexto] = useState('');
  // True mientras el agente está procesando
  const [estaCargando, setEstaCargando] = useState(false);
  // Ref al final de la lista de mensajes para auto-scroll
  const mensajesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll al último mensaje cuando cambia la lista
  useEffect(() => {
    mensajesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensajes, estaCargando]);

  // Auto-resize del textarea al escribir
  const handleTextareaChange = (e) => {
    setInputTexto(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${Math.min(ta.scrollHeight, 120)}px`;
    }
  };

  /**
   * Envía el mensaje al backend y actualiza el historial de conversación.
   * Implementa el patrón Early Return para manejar estados de borde primero.
   */
  const enviarMensaje = useCallback(async (textoAEnviar) => {
    const textoProcesado = textoAEnviar.trim();

    // Early return: no enviar si está vacío o ya está cargando
    if (!textoProcesado || estaCargando) return;

    const mensajeUsuario = { role: 'user', content: textoProcesado };

    // Historial previo sin el nuevo mensaje (para enviarlo al backend)
    const historialAnterior = mensajes.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    // Actualizar UI: añadir el mensaje del usuario y limpiar input
    setMensajes((prev) => [...prev, mensajeUsuario]);
    setInputTexto('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setEstaCargando(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pregunta: textoProcesado,
          historial: historialAnterior,
        }),
      });

      if (!response.ok) {
        // Propagar el error hacia arriba — la capa UI lo manejará
        throw new Error(`Error del servidor: ${response.status}`);
      }

      const data = await response.json();
      const mensajeAgente = { role: 'model', content: data.respuesta };
      setMensajes((prev) => [...prev, mensajeAgente]);

    } catch (error) {
      // Estado: Error — mensaje legible para el operador, no el error técnico
      const mensajeError = {
        role: 'model',
        content:
          '⚠️ **No pude conectarme con el sistema.** Verifica que el servidor esté activo e intenta de nuevo.',
      };
      setMensajes((prev) => [...prev, mensajeError]);
    } finally {
      setEstaCargando(false);
    }
  }, [mensajes, estaCargando]);

  // Manejar envío con Enter (Shift+Enter para nueva línea)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      enviarMensaje(inputTexto);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    enviarMensaje(inputTexto);
  };

  const hayMensajes = mensajes.length > 0;

  return (
    <div className="agente-ia-wrapper">

      {/* ---- Cabecera ---- */}
      <div className="agente-ia-header">
        <div className="agente-ia-header-avatar">
          <span className="material-symbols-outlined">smart_toy</span>
        </div>
        <div className="agente-ia-header-info">
          <h2>Agente IA de Prevención</h2>
          <div className="agente-ia-status-dot">IA Activa y Sincronizada</div>
        </div>
      </div>

      {/* ---- Área de mensajes ---- */}
      <div className="agente-ia-messages">
        {/* Estado: Empty — pantalla de bienvenida */}
        {!hayMensajes && (
          <WelcomeScreen onSugerenciaClick={enviarMensaje} />
        )}

        {/* Estado: Data — historial de mensajes */}
        {hayMensajes && mensajes.map((msg, index) => (
          <MessageBubble key={index} mensaje={msg} />
        ))}

        {/* Estado: Loading — indicador de escritura del agente */}
        {estaCargando && <TypingIndicator />}

        {/* Ancla para el auto-scroll */}
        <div ref={mensajesEndRef} />
      </div>

      {/* ---- Área de input ---- */}
      <div className="agente-ia-input-area">
        <form className="agente-ia-input-form" onSubmit={handleSubmit}>
          <textarea
            ref={textareaRef}
            className="agente-ia-textarea"
            placeholder="Haz una pregunta al Agente IA sobre el sistema de drenaje..."
            value={inputTexto}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={estaCargando}
            id="agente-ia-input"
          />
          <button
            type="submit"
            className="agente-ia-send-btn"
            disabled={!inputTexto.trim() || estaCargando}
            aria-label="Enviar mensaje"
            id="agente-ia-send-btn"
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </form>
        <p className="agente-ia-footer-note">
          La recomendación IA debe validarse antes de ejecutar acciones.
        </p>
      </div>

    </div>
  );
};
