import type { NextConfig } from "next";

// Dominios de terceros que el sitio carga realmente (revisado con grep sobre
// app/, components/, lib/ y data/): GTM/GA4/Ads (googletagmanager.com),
// Meta Pixel (facebook.net/facebook.com), Microsoft Clarity (clarity.ms),
// el formulario embebido de GoHighLevel (incluye Cloudflare
// Turnstile dentro de su propio iframe, que no necesita entrar en esta CSP
// porque corre en el documento del iframe, con su propia CSP), Firebase
// Storage (algunas imágenes legacy) y Vercel Blob (vídeos/imágenes actuales
// del portfolio). Las fuentes (Manrope, Cormorant Garamond) se sirven via
// next/font y quedan self-hosted, sin necesidad de fonts.googleapis.com.
//
// 'unsafe-inline' en script-src/style-src se mantiene porque GA4/GTM/Meta
// Pixel/Clarity se inyectan como <script> inline (next/script con contenido
// literal, sin nonce) y varios componentes usan estilos inline; pasar a un
// CSP basado en nonce sería más estricto pero requiere middleware nuevo, así
// que se deja fuera de este cambio para no arriesgar con lo ya en producción.
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  // Google tag (GA4 + Google Ads), Meta Pixel, Microsoft Clarity (carga el script real desde scripts.clarity.ms) y GHL.
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://www.googleadservices.com https://*.doubleclick.net https://www.google.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms https://api.fitnesslaunch.es https://api.daniaceros.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://ceoesocreo.com https://firebasestorage.googleapis.com https://kgtz1gujr7extokb.public.blob.vercel-storage.com https://icons.duckduckgo.com https://t3.gstatic.com https://storage.googleapis.com https://www.facebook.com https://*.google-analytics.com https://*.googletagmanager.com https://www.googleadservices.com https://*.doubleclick.net https://www.google.com https://www.google.es https://*.clarity.ms https://c.bing.com https://lavueltaalmundosinunduro.com",
  "media-src 'self' blob: https://kgtz1gujr7extokb.public.blob.vercel-storage.com https://firebasestorage.googleapis.com https://lavueltaalmundosinunduro.com",
  // hls.js (VSL adaptativo): MediaSource usa URLs blob: y su worker se crea desde un blob:
  "worker-src 'self' blob:",
  "font-src 'self' data: https://fonts.gstatic.com",
  // GA4 envía a region1.google-analytics.com (y otros *.google-analytics.com / *.analytics.google.com);
  // Google Ads a www.google.com/ccm, google.com/ccm/form-data (sin www) y *.doubleclick.net (ad./googleads./stats.);
  // Clarity a *.clarity.ms. Meta Pixel: además de facebook.com, la config del píxel (connect.facebook.net/signals/config)
  // declara dos endpoints de servidor propios (…a.run.app y …on.aws) y los rota (30-nov-26: mpc-pilot-1-….a.run.app y 0l-….ecs.us-west-2.on.aws
  // salían bloqueados en consola): por eso, además de los dos de siempre, *.a.run.app y *.on.aws.
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://google.com https://www.google.es https://*.doubleclick.net https://www.googleadservices.com https://connect.facebook.net https://www.facebook.com https://mpc2-prod-26-is5qnl632q-uc.a.run.app https://5z-2b6b7616f94640c2840d1841e1ac24c3.ecs.us-east-1.on.aws https://*.a.run.app https://*.on.aws https://*.clarity.ms https://api.fitnesslaunch.es https://api.daniaceros.com https://firebasestorage.googleapis.com https://kgtz1gujr7extokb.public.blob.vercel-storage.com",
  "frame-src 'self' https://www.youtube-nocookie.com https://api.fitnesslaunch.es https://api.daniaceros.com https://www.googletagmanager.com https://*.doubleclick.net https://www.facebook.com",
  // Meta Pixel envía algunos eventos con un <form> POST a www.facebook.com/tr.
  "form-action 'self' https://api.fitnesslaunch.es https://api.daniaceros.com https://www.facebook.com",
].join("; ");

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: true,
  experimental: {
    // app/global-not-found.tsx: 404 con el documento completo (Header,
    // metadata) ahora que el layout raíz vive en app/[lang].
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
  // /podcast: sublanding del servicio «C(R)EO para empresas» (HTML estático en public/podcast, generado desde CEO_O_ESO_CREO/landing/src/build.py).
  async rewrites() {
    return { beforeFiles: [{ source: "/podcast", destination: "/podcast/index.html" }] };
  },
  async redirects() {
    return [
      // Rooftop Content Studio ahora es A0Studios: la ficha del proyecto vive en /a0studios
      // (equivalente uno a uno, en el mismo idioma), que enlaza a a0studios.es.
      { source: "/the-rooftop-content-studio", destination: "/a0studios", statusCode: 301 },
      { source: "/es/the-rooftop-content-studio", destination: "/a0studios", statusCode: 301 },
      { source: "/en/the-rooftop-content-studio", destination: "/en/a0studios", statusCode: 301 },
      // /servicios/instituciones era un duplicado de /servicios/institucional (200 con canonical): ahora 308.
      { source: "/servicios/instituciones", destination: "/servicios/institucional", permanent: true },
      { source: "/en/servicios/instituciones", destination: "/en/servicios/institucional", permanent: true },
      // URL de la web antigua que sigue indexada (daba 404): 301 al artículo equivalente.
      { source: "/video-promocional-madrid", destination: "/blog/produccion-video-promocional-empresas-madrid", statusCode: 301 },
      // Landings de anuncios: /lp/<slug-largo> (15-sep-2026, unas horas en producción) → /eventos/<slug-corto>.
      { source: "/lp/evento-corporativo-madrid", destination: "/eventos/corporativos", statusCode: 301 },
      { source: "/lp/error-mas-caro-de-tu-evento", destination: "/eventos/grabalo-bien", statusCode: 301 },
      { source: "/lp/no-lo-grabes-con-el-movil", destination: "/eventos/sin-movil", statusCode: 301 },
      { source: "/lp/sin-segunda-toma", destination: "/eventos/sin-segunda-toma", statusCode: 301 },
      { source: "/lp/video-del-evento-sin-publicar", destination: "/eventos/video-sin-publicar", statusCode: 301 },
      { source: "/lp/deja-de-buscar-filmmaker", destination: "/eventos/un-solo-filmmaker", statusCode: 301 },
      { source: "/lp/filmmaker-sin-intermediarios", destination: "/eventos/sin-intermediarios", statusCode: 301 },
      { source: "/lp/video-evento-en-48-horas", destination: "/eventos/video-en-48-horas", statusCode: 301 },
      { source: "/lp/video-resumen-de-tu-evento", destination: "/eventos/llena-el-siguiente", statusCode: 301 },
      { source: "/lp/video-evento-imagen-de-marca", destination: "/eventos/imagen-de-marca", statusCode: 301 },
      { source: "/lp/un-problema-menos-en-tu-evento", destination: "/eventos/un-problema-menos", statusCode: 301 },
      { source: "/lp/testimonios-de-tu-evento", destination: "/eventos/testimonios", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: CSP },
        ],
      },
    ];
  },
};

export default nextConfig;
