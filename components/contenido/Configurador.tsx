"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import clsx from "clsx"
import { whatsappUrl } from "@/lib/contact"
import {
  CREADORES,
  DESCUENTO_TRIMESTRAL,
  EXTRA_GESTION,
  EXTRA_GUIONES,
  EXTRA_OFICINA,
  PACKS,
  type Creador,
} from "@/lib/contenido-redes"

const eur = (n: number) => `${n.toLocaleString("es-ES", { useGrouping: "always" })} €`
const FOCUS = "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"

function Silueta() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-1/2 w-1/2 text-white/25" fill="currentColor">
      <circle cx="12" cy="8" r="4.2" />
      <path d="M3.5 22c.6-5 4.2-7.8 8.5-7.8s7.9 2.8 8.500 7.800z" />
    </svg>
  )
}

function Paso({ n, titulo, ayuda, children }: { n: number; titulo: string; ayuda?: string; children: ReactNode }) {
  return (
    <fieldset id={`paso-${n}`} className="scroll-mt-6 border-t border-white/10 pt-8">
      <legend className="sr-only">{titulo}</legend>
      <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Paso {n}</p>
      <h3 className="mt-2 font-display text-[28px] font-semibold leading-tight sm:text-[34px]">{titulo}</h3>
      {ayuda ? <p className="mt-1 text-[14px] text-white/55">{ayuda}</p> : null}
      <div className="mt-6">{children}</div>
    </fieldset>
  )
}

function Opcion({ activa, onClick, titulo, texto, etiqueta }: { activa: boolean; onClick: () => void; titulo: string; texto: string; etiqueta?: string }) {
  return (
    <button
      type="button"
      aria-pressed={activa}
      onClick={onClick}
      className={clsx(
        "relative rounded-2xl border p-5 text-left",
        FOCUS,
        activa ? "border-white bg-white/[0.09]" : "border-white/12 bg-white/[0.02] hover:border-white/35",
      )}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-[16px] font-semibold">{titulo}</span>
        <span aria-hidden className={clsx("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] text-black", activa ? "border-white bg-white" : "border-white/30")}>
          {activa ? "✓" : ""}
        </span>
      </span>
      <span className="mt-2 block text-[13px] leading-[1.6] text-white/60">{texto}</span>
      {etiqueta ? <span className="mt-3 inline-block rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/70">{etiqueta}</span> : null}
    </button>
  )
}

function FichaCreador({ creador, onElegir, onCerrar }: { creador: Creador; onElegir: () => void; onCerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => ref.current?.showModal(), [])
  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      aria-label={creador.nombre}
      className="m-auto w-[min(92vw,340px)] rounded-3xl border border-white/15 bg-[#111] p-4 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex aspect-[9/14] max-h-[62svh] w-full items-center justify-center overflow-hidden rounded-2xl bg-white/[0.04]">
        {creador.video ? (
          <video src={creador.video} poster={creador.foto} controls autoPlay playsInline className="h-full w-full object-cover" />
        ) : (
          <span className="px-6 text-center text-[13px] text-white/45">Aquí irá su vídeo de presentación</span>
        )}
      </div>
      <p className="mt-4 text-[16px] font-semibold">{creador.nombre}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onCerrar} className={clsx("min-h-[48px] flex-1 rounded-2xl border border-white/20 text-[13px]", FOCUS)}>Ver otros</button>
        <button type="button" onClick={onElegir} className={clsx("min-h-[48px] flex-1 rounded-2xl bg-white text-[13px] font-semibold text-black", FOCUS)}>Elegir</button>
      </div>
    </dialog>
  )
}

export default function Configurador() {
  const [genero, setGenero] = useState<"f" | "m">("f")
  const [creador, setCreador] = useState<Creador | null>(null)
  const [viendo, setViendo] = useState<Creador | null>(null)
  const [guiones, setGuiones] = useState(true)
  const [reels, setReels] = useState(12)
  const [oficina, setOficina] = useState(false)
  const [gestion, setGestion] = useState(true)
  const [trimestral, setTrimestral] = useState(false)
  const [barra, setBarra] = useState(false)
  const zona = useRef<HTMLElement>(null)

  useEffect(() => {
    // La barra de total solo acompaña mientras se está configurando (no tapa el resumen final ni el resto).
    const onScroll = () => {
      const r = zona.current?.getBoundingClientRect()
      const resumen = document.getElementById("resumen")?.getBoundingClientRect()
      setBarra(!!r && !!resumen && r.top < window.innerHeight * 0.6 && resumen.top > window.innerHeight - 80)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const pack = PACKS.find((p) => p.reels === reels)!
  const mensual = pack.base + (guiones ? EXTRA_GUIONES : 0) + (oficina ? EXTRA_OFICINA : 0) + (gestion ? EXTRA_GESTION : 0)
  const conDescuento = Math.round(mensual * (1 - DESCUENTO_TRIMESTRAL))
  const cuota = trimestral ? conDescuento : mensual

  const lineas: [string, string][] = [
    ["Creador", creador?.nombre ?? "Sin elegir"],
    ["Estrategia y guiones", guiones ? "Los preparamos nosotros" : "Los preparáis vosotros"],
    ["Contenido", `${reels} reels al mes, editados`],
    ["Grabación", `${oficina ? "En vuestras oficinas" : "En nuestro estudio"} · ${pack.sesion}`],
    ["Publicación", gestion ? "Publicamos y gestionamos las redes" : "Publicáis vosotros"],
    ...(pack.extras ? ([["Incluye además", pack.extras.join(", ")]] as [string, string][]) : []),
  ]

  const pedido = whatsappUrl(
    [
      "Hola Dani, he montado este plan en la web:",
      ...lineas.map(([k, v]) => `· ${k}: ${v}`),
      trimestral ? `· Pago trimestral: ${eur(conDescuento * 3)} + IVA (${eur(conDescuento)}/mes)` : `· Pago en 3 cuotas: ${eur(mensual)}/mes + IVA (3 meses, el primero de prueba)`,
    ].join("\n"),
  )

  return (
    <section ref={zona} id="configurador" className="mx-auto mt-28 max-w-5xl scroll-mt-6 px-4">
      <p className="text-center text-[11px] uppercase tracking-[0.18em] text-white/45">Configurador</p>
      <h2 className="mt-3 text-center font-display text-[clamp(1.9rem,5vw,3rem)] font-semibold leading-[1.05]">Monta tu plan a medida</h2>

      <div className="mt-12 space-y-12">
        <Paso n={1} titulo="Elige tu creador" ayuda="Pulsa sobre cada perfil para ver su presentación.">
          <div className="inline-flex rounded-full border border-white/12 p-1">
            {([["f", "Actrices"], ["m", "Actores"]] as const).map(([g, label]) => (
              <button key={g} type="button" aria-pressed={genero === g} onClick={() => setGenero(g)} className={clsx("min-h-[44px] rounded-full px-5 text-[13px]", FOCUS, genero === g ? "bg-white font-semibold text-black" : "text-white/65")}>
                {label}
              </button>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
            {CREADORES.filter((c) => c.genero === genero).map((c) => (
              <button key={c.id} type="button" aria-pressed={creador?.id === c.id} onClick={() => setViendo(c)} className={clsx("group rounded-2xl text-center", FOCUS)}>
                <span className={clsx("relative flex aspect-square items-end justify-center overflow-hidden rounded-2xl border bg-gradient-to-b from-white/[0.07] to-white/[0.02]", creador?.id === c.id ? "border-white ring-2 ring-white" : "border-white/10 group-hover:border-white/40")}>
                  {c.foto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.foto} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Silueta />
                  )}
                  <span aria-hidden className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-[10px]">
                    {creador?.id === c.id ? "✓" : "▶"}
                  </span>
                </span>
                <span className="mt-1.5 block text-[12px] text-white/65">{c.nombre}</span>
              </button>
            ))}
          </div>
        </Paso>

        <Paso n={2} titulo="¿Quién prepara los guiones?">
          <div className="grid gap-3 sm:grid-cols-2">
            <Opcion activa={guiones} onClick={() => setGuiones(true)} titulo="Nosotros" texto="Estrategia y guiones hechos para tu empresa. Tú solo los revisas y apruebas." etiqueta="Llave en mano" />
            <Opcion activa={!guiones} onClick={() => setGuiones(false)} titulo="Vosotros" texto="Nos pasáis los guiones listos y nosotros grabamos y editamos." />
          </div>
        </Paso>

        <Paso n={3} titulo="¿Cuántos reels al mes?" ayuda="Piezas totales por trimestre. La edición va incluida en todas.">
          <div className="grid grid-cols-5 gap-2">
            {PACKS.map((p) => (
              <button key={p.reels} type="button" aria-pressed={reels === p.reels} onClick={() => setReels(p.reels)} className={clsx("relative min-h-[84px] rounded-2xl border py-3", FOCUS, reels === p.reels ? "border-white bg-white text-black" : "border-white/12 bg-white/[0.02] hover:border-white/35")}>
                <span className="block font-display text-[30px] font-semibold leading-none sm:text-[40px]">{p.reels}</span>
                <span className="mt-1 block text-[11px] opacity-60">reels/mes</span>
                <span className={clsx("mx-1 mt-2 block rounded-full px-1 py-1 text-[10px] font-semibold leading-tight sm:mx-3 sm:text-[12px]", reels === p.reels ? "bg-black text-white" : "bg-white/10 text-white")}>
                  {p.reels * 3} piezas
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-[14px] text-white/70">
            Incluye <strong className="text-white">{pack.sesion}</strong>
            {pack.extras ? <>, más {pack.extras.join(", ").toLowerCase()}</> : null}. Son {pack.reels * 3} reels por trimestre: se graban por adelantado y se reparten en tres meses.
          </p>
        </Paso>

        <Paso n={4} titulo="¿Dónde grabamos?">
          <div className="grid gap-3 sm:grid-cols-2">
            <Opcion activa={!oficina} onClick={() => setOficina(false)} titulo="En nuestro estudio" texto="A0 Studios, Ronda de Atocha 16, Madrid. No tienes ni que venir." />
            <Opcion activa={oficina} onClick={() => setOficina(true)} titulo="En vuestras oficinas" texto="Nos desplazamos con el creador y el equipo para grabar en vuestro espacio." />
          </div>
        </Paso>

        <Paso n={5} titulo="¿Quién publica?">
          <div className="grid gap-3 sm:grid-cols-2">
            <Opcion activa={gestion} onClick={() => setGestion(true)} titulo="Nos encargamos de todo" texto="Programación, publicación e interacciones: community manager incluido." etiqueta="Llave en mano" />
            <Opcion activa={!gestion} onClick={() => setGestion(false)} titulo="Publicáis vosotros" texto="Os entregamos los vídeos aprobados y los subís cuando queráis." />
          </div>
        </Paso>

        <div id="resumen" className="scroll-mt-6 rounded-3xl border border-white/15 bg-white/[0.03] p-5 sm:p-8">
          <h3 className="font-display text-[28px] font-semibold sm:text-[34px]">Tu pedido</h3>
          <dl className="mt-4">
            {lineas.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 border-b border-white/10 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[13px] text-white/50">{k}</dt>
                <dd className="text-[14px] sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Opcion activa={trimestral} onClick={() => setTrimestral(true)} titulo={`${eur(conDescuento)}/mes`} texto={`Trimestral: ${eur(conDescuento * 3)} por adelantado. Ahorras ${eur((mensual - conDescuento) * 3)} cada trimestre.`} etiqueta="−10 %" />
            <Opcion activa={!trimestral} onClick={() => setTrimestral(false)} titulo={`${eur(mensual)}/mes`} texto="En 3 cuotas. Si la primera pieza no te convence, tienes 5 días hábiles para cancelar y pagas solo el primer mes." etiqueta="Primer mes de prueba" />
          </div>
          <p className="mt-3 text-[12px] text-white/45">{trimestral ? "Compromiso de 3 meses. El pago por adelantado no incluye mes de prueba." : "Compromiso de 3 meses, con el primero de prueba."} Precios provisionales, sin IVA.</p>
          {creador ? (
            <a href={pedido} target="_blank" rel="noopener" className="mt-6 flex min-h-[58px] w-full items-center justify-center rounded-2xl bg-white px-6 text-center text-[13px] font-semibold uppercase tracking-[0.06em] text-black hover:bg-white/90">
              Quiero este plan
            </a>
          ) : (
            <a href="#paso-1" className="mt-6 flex min-h-[58px] w-full items-center justify-center rounded-2xl border border-white/30 px-6 text-center text-[13px] font-semibold uppercase tracking-[0.06em]">
              Elige tu creador para continuar
            </a>
          )}
        </div>
      </div>

      <div inert={!barra} className={clsx("fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300", barra ? "translate-y-0" : "translate-y-[130%]")}>
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/85 py-3 pl-5 pr-3 backdrop-blur-xl">
          <div>
            <p className="text-[20px] font-semibold tabular-nums">{eur(cuota)}<span className="text-[12px] font-normal text-white/55">/mes + IVA</span></p>
            <p className="text-[11px] text-white/50">{reels} reels · {trimestral ? "trimestral" : "mensual"} · precio provisional</p>
          </div>
          <a href="#resumen" className="flex min-h-[48px] items-center rounded-xl bg-white px-5 text-[13px] font-semibold text-black">Ver resumen</a>
        </div>
      </div>

      {viendo ? <FichaCreador key={viendo.id} creador={viendo} onCerrar={() => setViendo(null)} onElegir={() => { setCreador(viendo); setViendo(null) }} /> : null}
    </section>
  )
}
