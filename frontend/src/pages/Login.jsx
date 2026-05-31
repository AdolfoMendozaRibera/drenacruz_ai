import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Shield, Mail, Lock, CheckCircle, Users, TreePine, DollarSign } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export const Login = () => {
  const { login, operator, loading: authLoading } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  // React Hook Form para validación sin fricción
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    }
  })

  // Si ya tiene sesión activa de operador, redirigir directo al Dashboard
  if (operator) {
    return <Navigate to="/dashboard" replace />
  }

  // Manejar envío de credenciales
  const onSubmit = async (data) => {
    setSubmitting(true)
    const toastId = toast.loading('Autenticando operador...')
    
    try {
      await login(data.email, data.password)
      toast.success('¡Sesión iniciada con éxito!', { id: toastId })
      navigate('/dashboard', { replace: true })
    } catch (error) {
      // Manejar el error y mostrarlo amigablemente en español
      let errorMessage = error.message || 'Error al intentar conectar con el servidor.'
      if (error.message === 'Invalid login credentials') {
        errorMessage = 'El correo electrónico o la contraseña son incorrectos.'
      }
      toast.error(errorMessage, { id: toastId })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-container animate-fade-in">
      {/* 1. Lateral Izquierdo: Banner de Triple Impacto (GDG Hackathon) */}
      <div className="login-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <span className="hackathon-tag">GDG Santa Cruz • Build with AI 2026</span>
          <h1 className="banner-title">DrenaCruz AI</h1>
          <p className="banner-subtitle">
            Sistema de Alerta Temprana y Gestión Preventiva de Inundaciones Urbanas
          </p>

          <div className="triple-impact-grid">
            <div className="impact-item">
              <div className="impact-icon-wrapper">
                <Users size={20} />
              </div>
              <div>
                <h4>Impacto Social</h4>
                <p>Previene pérdidas y resguarda la seguridad de familias en zonas bajas.</p>
              </div>
            </div>

            <div className="impact-item">
              <div className="impact-icon-wrapper">
                <TreePine size={20} />
              </div>
              <div>
                <h4>Impacto Ambiental</h4>
                <p>Retiro planificado de plásticos y sedimentos antes de contaminar el Río Piraí.</p>
              </div>
            </div>

            <div className="impact-item">
              <div className="impact-icon-wrapper">
                <DollarSign size={20} />
              </div>
              <div>
                <h4>Impacto Económico</h4>
                <p>Optimiza el presupuesto municipal migrando de limpieza reactiva a preventiva.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Lateral Derecho: Formulario de Login de Operador */}
      <div className="login-form-side">
        <div className="login-card">
          <div className="login-header">
            <div className="shield-icon">
              <Shield size={32} />
            </div>
            <h2>Acceso Operativo</h2>
            <p>Ingresa tus credenciales autorizadas por la Alcaldía / SEARPI</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="login-form">
            {/* Input Correo */}
            <div className="input-group">
              <label htmlFor="email">Correo Electrónico</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input
                  id="email"
                  type="email"
                  placeholder="ejemplo@municipio.gob.bo"
                  className={errors.email ? 'input-error' : ''}
                  disabled={submitting || authLoading}
                  {...register('email', {
                    required: 'El correo electrónico es obligatorio',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Ingresa una dirección de correo válida',
                    },
                  })}
                />
              </div>
              {errors.email && <span className="error-text">{errors.email.message}</span>}
            </div>

            {/* Input Contraseña */}
            <div className="input-group">
              <label htmlFor="password">Contraseña</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className={errors.password ? 'input-error' : ''}
                  disabled={submitting || authLoading}
                  {...register('password', {
                    required: 'La contraseña es obligatoria',
                    minLength: {
                      value: 6,
                      message: 'La contraseña debe tener al menos 6 caracteres',
                    },
                  })}
                />
              </div>
              {errors.password && <span className="error-text">{errors.password.message}</span>}
            </div>

            {/* Botón Ingresar */}
            <button
              type="submit"
              className="btn-login"
              disabled={submitting || authLoading}
            >
              {submitting || authLoading ? (
                <div className="spinner"></div>
              ) : (
                'Iniciar Sesión Operativa'
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>
              DrenaCruz AI es una plataforma en modelo White Label.<br />
              Soporte Técnico: <strong>soporte@drenacruz.ai</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
