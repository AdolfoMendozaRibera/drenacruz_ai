# DrenaCruz AI — Frontend Administrativo (React)

Este directorio contiene el frontend web de marca blanca (White Label) de **DrenaCruz AI**, diseñado en **React 18** utilizando **Vite** como empaquetador de ultra-velocidad y estilizado completamente con **Vanilla CSS** para garantizar el cumplimiento de los tokens de diseño de la marca.

---

## 🎨 Sistema de Diseño Integrado
*   **Tipografía:** `Plus Jakarta Sans` para titulares de impacto y `Inter` para cuerpos de texto fluidos.
*   **Alineación Estética (Stitch):**
    *   `--color-primary` (Azul profundo): `#0B5CAD`
    *   `--color-secondary` (Turquesa): `#00A6A6`
    *   `--color-background` (Fondo gris claro): `#F8FAFC`
    *   `--color-surface` (Superficie tarjetas): `#FFFFFF`

---

## 🔒 Lógica de Autenticación de Operador
Implementa el flujo de seguridad estricto de Supabase Auth:
1.  El usuario envía sus credenciales.
2.  La sesión se valida mediante `supabase.auth.signInWithPassword()`.
3.  Una vez exitoso, se consulta la base de datos en la tabla de control **`operators`**.
4.  Si el usuario no existe en `operators` o su campo `is_active` es falso, la sesión se **destruye automáticamente** mediante `supabase.auth.signOut()` y se muestra un mensaje de acceso denegado.
5.  Las rutas privadas están completamente blindadas con el componente `<ProtectedRoute />` y los estados de carga global en `<AuthContext />`.

---

## 🛠️ Instalación y Ejecución

Sigue estos pasos en tu terminal (asegúrate de estar dentro del directorio `frontend/`):

### 1. Instalar dependencias de Node
Instala todas las librerías necesarias del proyecto:

```bash
npm install
```

### 2. Configurar Variables de Entorno
Copia el archivo de plantilla a tu entorno de trabajo:

```bash
# Windows (PowerShell)
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

Abre el archivo `.env` y asegúrate de rellenar la variable `VITE_SUPABASE_ANON_KEY` con tu clave anónima real de Supabase (la URL del proyecto ya está preconfigurada con la tuya).

### 3. Iniciar el Servidor de Desarrollo
Corre la aplicación local en modo hot-reload:

```bash
npm run dev
```

La aplicación estará corriendo y disponible en: **`http://localhost:5173`**

---

## 📂 Componentes Principales

*   **`src/lib/supabase.js`**: Conexión con Supabase utilizando variables de entorno de Vite.
*   **`src/context/AuthContext.jsx`**: Proveedor global de sesión persistente con Supabase e inyección de datos de operadores.
*   **`src/components/ProtectedRoute.jsx`**: Middleware visual que protege rutas privadas.
*   **`src/pages/Login.jsx` & `Login.css`**: Pantalla de Login de marca blanca y triple impacto responsiva.
*   **`src/pages/Dashboard.jsx` & `Dashboard.css`**: Panel de control temporal de operador con información de legajo y cierre de sesión.
