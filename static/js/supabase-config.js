/**
 * Supabase config para GitHub Pages / frontend estático.
 *
 * REGLA: Solo usar URL del proyecto + clave pública (anon o publishable).
 * NUNCA usar service_role ni claves privadas en el navegador.
 *
 * En Supabase: activar RLS (Row Level Security) en la tabla projects
 * y permitir SELECT público para que la anon key sea segura.
 *
 * Reemplaza los valores con tu proyecto Supabase:
 * - URL: Dashboard → Project Settings → API → Project URL
 * - Anon key: Dashboard → Project Settings → API → anon public
 *   (o publishable key cuando esté disponible)
 */
(function () {
  'use strict';

  window.SupabaseConfig = {
    url: 'https://TU-PROYECTO.supabase.co',
    anonKey: 'TU_ANON_O_PUBLISHABLE_KEY'
  };

  // Si prefieres no commitear la clave, deja anonKey vacío y configura en build/deploy
  // o usa variables de entorno en tu pipeline (ej. reemplazo en CI).
  if (typeof window.__SUPABASE_URL__ !== 'undefined') {
    window.SupabaseConfig.url = window.__SUPABASE_URL__;
  }
  if (typeof window.__SUPABASE_ANON_KEY__ !== 'undefined') {
    window.SupabaseConfig.anonKey = window.__SUPABASE_ANON_KEY__;
  }
})();
