// Servicio «Tu empresa en redes sin hacer nada» (MVP): precios, packs y creadores. Todo lo editable está aquí.
// Bases al mes sin IVA, fijadas por Dani el 16-dic-2026 (coste: actor 50 €/h, sesión 100 €/h, edición 40→30 €/pieza).

export const EXTRA_GUIONES = 100 // € / mes: estrategia y guiones los hacemos nosotros
export const EXTRA_OFICINA = 100 // € / mes: grabación en las oficinas del cliente
export const EXTRA_GESTION = 100 // € / mes: publicación y community management
export const DESCUENTO_TRIMESTRAL = 0.1

export type Pack = { reels: number; base: number; sesion: string; extras?: string[]; destacado?: boolean }

export const PACKS: Pack[] = [
  { reels: 8, base: 800, sesion: "1 sesión de 2 h al trimestre" },
  { reels: 12, base: 900, sesion: "1 sesión de 3 h al trimestre", destacado: true },
  { reels: 16, base: 1100, sesion: "1 sesión de 4 h al trimestre" },
  { reels: 20, base: 1250, sesion: "2 sesiones de hasta 3 h al trimestre (meses 1 y 3)" },
  {
    reels: 30,
    base: 1800,
    sesion: "1 sesión al mes de hasta 3 h",
    extras: ["Fotos para miniaturas", "Diseño de miniaturas", "B-roll de tu empresa"],
  },
]

// `foto` y `video`: rutas o URLs. Mientras no existan, se muestra la silueta y un hueco para el vídeo.
export type Creador = { id: string; nombre: string; genero: "f" | "m"; foto?: string; video?: string }

export const CREADORES: Creador[] = (["f", "m"] as const).flatMap((genero) =>
  Array.from({ length: 10 }, (_, i) => {
    const n = String(i + 1).padStart(2, "0")
    return { id: `${genero}${n}`, genero, nombre: `${genero === "f" ? "Actriz" : "Actor"} ${n}` }
  }),
)
