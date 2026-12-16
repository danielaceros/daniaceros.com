// Servicio «Tu empresa en redes sin hacer nada» (MVP): precios, packs y creadores. Todo lo editable está aquí.
// ⚠️ PRECIOS PROVISIONALES: los `base` de cada pack están pendientes de decisión.

export const EXTRA_GUIONES = 200 // € / mes: estrategia y guiones los hacemos nosotros
export const EXTRA_OFICINA = 200 // € / mes: grabación en las oficinas del cliente
export const EXTRA_GESTION = 200 // € / mes: publicación y community management
export const DESCUENTO_TRIMESTRAL = 0.1

export type Pack = { reels: number; base: number; sesion: string; extras?: string[]; destacado?: boolean }

export const PACKS: Pack[] = [
  { reels: 8, base: 690, sesion: "1 sesión de 2 h al trimestre" },
  { reels: 12, base: 890, sesion: "1 sesión de 3 h al trimestre", destacado: true },
  { reels: 16, base: 1090, sesion: "1 sesión de 4 h al trimestre" },
  { reels: 20, base: 1290, sesion: "2 sesiones de hasta 3 h al trimestre (meses 1 y 3)" },
  {
    reels: 30,
    base: 1790,
    sesion: "1 sesión al mes de hasta 4 h",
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
