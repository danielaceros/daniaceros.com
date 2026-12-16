// MVP de «Tu empresa en redes sin hacer nada». URL y nombre temporales: solo ES, noindex, fuera del sitemap.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { toLang } from "@/lib/i18n"
import Configurador from "@/components/contenido/Configurador"
import { whatsappUrl } from "@/lib/contact"

export const metadata: Metadata = {
  title: { absolute: "Tu empresa en redes sin hacer nada | Dani Acero" },
  description: "Reels para tu empresa cada mes, con un actor o actriz que da la cara por vosotros. Guiones, grabación, edición y publicación.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/contenido/tu-empresa-en-redes" },
}

const H2 = "font-display text-[clamp(1.9rem,5vw,3rem)] font-semibold leading-[1.05]"
const KICKER = "font-inter text-[11px] uppercase tracking-[0.18em] text-white/45"
const CARD = "rounded-2xl border border-white/10 bg-white/[0.02]"

const PASOS = [
  ["Eliges", "Tu creador, cuántos reels al mes y de qué nos encargamos."],
  ["Apruebas los guiones", "Preparamos estrategia y guiones. Los revisas cuando puedas."],
  ["Grabamos sin ti", "Una mañana con tu actor o actriz. Tú sigues a lo tuyo."],
  ["Apruebas los vídeos", "Te llegan editados. Das el OK y se programan."],
]

const FAQ = [
  ["Nadie en mi empresa quiere salir en cámara", "No hace falta. Eliges un actor o actriz y es quien da la cara mes a mes."],
  ["No tenemos tiempo para crear contenido", "Con todo incluido, lo vuestro son dos revisiones: guiones y vídeos finales."],
  ["¿Sirve para un sector tradicional?", "Está pensado justo para eso: empresas que tienen mucho que contar y nadie dedicado a contarlo."],
  ["¿Es para marcas personales?", "No. Si quien tiene que salir eres tú o tu dirección, este servicio no es el que necesitas."],
  ["¿Podemos escribir los guiones o publicar nosotros?", "Sí. Se elige en el configurador y el precio se ajusta."],
  ["¿Y si no me gusta cómo queda?", "Pagando en cuotas, el primer mes es de prueba. Te enviamos una primera pieza antes que las demás y tienes 5 días hábiles desde que la recibes para cancelar. Pagas solo ese mes y te llevas sus vídeos."],
  ["¿Hay permanencia?", "El plan es de tres meses, porque grabamos por adelantado. Pagando en cuotas puedes salir tras el primer mes avisando en plazo; si sigues, quedan comprometidos los tres."],
  ["¿Cómo se paga?", "En tres cuotas mensuales, cada una antes de editar los vídeos de ese mes, o el trimestre entero por adelantado con un 10 % de descuento. Se renueva cada tres meses."],
  ["¿Me entregáis todos los vídeos de golpe?", "No. Se graban juntos y os llegan mes a mes, para que los reviséis con calma."],
]

export default async function TuEmpresaEnRedesPage({ params }: { params: Promise<{ lang: string }> }) {
  if (toLang((await params).lang) !== "es") notFound()

  return (
    <main className="min-h-screen bg-[#0a0a0a] pb-40 font-inter text-white">
      <section className="mx-auto max-w-4xl px-4 pt-12 text-center sm:pt-20">
        <p className={KICKER}>Dani Acero · contenido para empresas</p>
        <h1 className="mt-5 font-display text-[clamp(2.6rem,9vw,5.5rem)] font-semibold leading-[0.98]">
          Tu empresa en redes<br />
          <span className="text-white/50">sin hacer nada</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.7] text-white/72 sm:text-[17px]">
          Reels cada mes con un actor o actriz que da la cara por vosotros. Sin que nadie de tu equipo tenga que salir en cámara.
        </p>
        <div className="mx-auto mt-10 flex aspect-video max-w-3xl flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03]">
          <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-xl text-black">▶</span>
          <span className="text-[13px] text-white/45">Vídeo de presentación · próximamente</span>
        </div>
        <a href="#configurador" className="mt-8 inline-flex min-h-[56px] items-center rounded-2xl bg-white px-8 text-[13px] font-semibold uppercase tracking-[0.06em] text-black hover:bg-white/90">
          Monta tu plan
        </a>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <h2 className={`${H2} text-center`}>Así funciona</h2>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map(([titulo, texto], i) => (
            <li key={titulo} className={`${CARD} p-6`}>
              <span className="font-display text-[34px] text-white/35">{i + 1}</span>
              <h3 className="mt-2 text-[16px] font-semibold">{titulo}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-white/62">{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <Configurador />

      <section className="mx-auto mt-28 max-w-6xl px-4">
        <p className={`${KICKER} text-center`}>Ejemplos</p>
        <h2 className={`${H2} mt-3 text-center`}>Así quedan los reels</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`${CARD} flex aspect-[9/16] items-center justify-center text-[13px] text-white/35`}>
              Ejemplo {n} · pendiente
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <p className={`${KICKER} text-center`}>Reseñas</p>
        <h2 className={`${H2} mt-3 text-center`}>Lo que dicen las empresas</h2>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <figure key={n} className="rounded-2xl border border-dashed border-white/15 p-6">
              <blockquote className="text-[14px] leading-[1.7] text-white/45">Reseña pendiente de añadir.</blockquote>
              <figcaption className="mt-5 text-[12px] text-white/35">Nombre · Empresa</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-4">
        <h2 className={`${H2} text-center`}>Antes de que preguntes</h2>
        <div className="mt-8 border-t border-white/10">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-white/10">
              <summary className="flex min-h-[64px] list-none items-center justify-between gap-4 py-3 text-[15px] font-medium">
                {q}
                <span aria-hidden className="text-white/45 group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-[14px] leading-[1.7] text-white/65">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center text-[14px] text-white/55">
          ¿Otra duda?{" "}
          <a className="underline underline-offset-4" target="_blank" rel="noopener" href={whatsappUrl("Hola Dani, tengo una duda sobre el servicio de contenido para empresas.")}>
            Escríbeme por WhatsApp
          </a>
        </p>
      </section>
    </main>
  )
}
