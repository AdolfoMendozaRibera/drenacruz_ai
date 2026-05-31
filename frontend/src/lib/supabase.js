import { createClient } from '@supabase/supabase-js'

// Carga las variables de entorno de Vite de forma segura
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    'Error crítico de configuración: Faltan las variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY.'
  )
}

// Inicializa el cliente único de Supabase para toda la aplicación frontend
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
