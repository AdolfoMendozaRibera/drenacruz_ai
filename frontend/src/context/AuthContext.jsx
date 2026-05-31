import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

// Crear el contexto de autenticación
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [operator, setOperator] = useState(null)
  const [loading, setLoading] = useState(true)

  // Función para validar la cuenta en la tabla 'operators'
  const validateOperator = async (authUserId) => {
    try {
      const { data, error } = await supabase
        .from('operators')
        .select('*')
        .eq('id', authUserId)
        .single()

      if (error || !data) {
        console.error('El usuario no existe en la tabla de operadores:', error)
        return { valid: false, errorMsg: 'Acceso denegado. Este correo no pertenece a un operador municipal autorizado.' }
      }

      if (!data.is_active) {
        console.error('La cuenta del operador está inactiva')
        return { valid: false, errorMsg: 'Acceso denegado. Tu cuenta de operador se encuentra deshabilitada temporalmente.' }
      }

      return { valid: true, operatorData: data }
    } catch (e) {
      console.error('Excepción al validar operador:', e)
      return { valid: false, errorMsg: 'Error de servidor al validar los permisos de acceso.' }
    }
  }

  // Iniciar sesión (Login)
  const login = async (email, password) => {
    setLoading(true)
    try {
      // 1. Autenticar con Supabase Auth
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw authError

      const authUser = data.user

      // 2. Validar que exista en la tabla operators y esté activo
      const validation = await validateOperator(authUser.id)

      if (!validation.valid) {
        // Si no es válido, cerramos la sesión de Supabase Auth inmediatamente
        await supabase.auth.signOut()
        setUser(null)
        setOperator(null)
        throw new Error(validation.errorMsg)
      }

      // Si todo es correcto, asignamos el estado
      setUser(authUser)
      setOperator(validation.operatorData)
      return { user: authUser, operator: validation.operatorData }
    } catch (error) {
      console.error('Error durante el proceso de login:', error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Cerrar sesión (Logout)
  const logout = async () => {
    setLoading(true)
    try {
      await supabase.auth.signOut()
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      setUser(null)
      setOperator(null)
      setLoading(false)
    }
  }

  // Persistencia de sesión al montar el componente
  useEffect(() => {
    let isMounted = true

    const initializeSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (session && isMounted) {
          setUser(session.user)
          
          const validation = await validateOperator(session.user.id)
          if (validation.valid && isMounted) {
            setOperator(validation.operatorData)
          } else if (isMounted) {
            // Si la sesión del token es válida pero ya no está en la tabla de operadores o está inactivo
            await supabase.auth.signOut()
            setUser(null)
            setOperator(null)
          }
        }
      } catch (e) {
        console.error('Error al inicializar sesión:', e)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    initializeSession()

    // Escuchar cambios del estado de autenticación de Supabase (ej. cierres de sesión remotos, tokens expirados)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!isMounted) return

      if (session) {
        setUser(session.user)
        const validation = await validateOperator(session.user.id)
        if (validation.valid && isMounted) {
          setOperator(validation.operatorData)
        } else if (isMounted) {
          await supabase.auth.signOut()
          setUser(null)
          setOperator(null)
        }
      } else {
        setUser(null)
        setOperator(null)
      }
      setLoading(false)
    })

    return () => {
      isMounted = false
      subscription?.unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, operator, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personalizado para consumir el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider')
  }
  return context
}
