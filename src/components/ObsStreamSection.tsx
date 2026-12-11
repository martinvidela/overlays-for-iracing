import { motion, useReducedMotion } from 'framer-motion'
import { Layers, Link2, MonitorOff, Radio } from 'lucide-react'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const OBS_FEATURES = [
  {
    icon: Link2,
    title: 'Todos juntos o uno por uno',
    description:
      'Cargá una única Browser Source con tu disposición completa o copiá el link individual de cada overlay.',
  },
  {
    icon: Layers,
    title: 'Visibilidad independiente',
    description:
      'Elegí por módulo si aparece en pantalla y stream, solo en tu stream o únicamente en tu monitor.',
  },
  {
    icon: MonitorOff,
    title: 'Sin capturar ventanas',
    description:
      'Olvidate de recortar capturas de juego o lidiar con bordes: movés un overlay con Edit Layout y OBS lo sigue.',
  },
] as const

export function ObsStreamSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="obs"
      aria-labelledby="obs-heading"
      className="scroll-mt-20 border-y border-white/[0.08] bg-[#1e1e1f]/25 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Local Server & Browser Source Explanation */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
              <Radio className="h-3.5 w-3.5" />
              <span>Listo para streamers · OBS</span>
            </div>

            <h2
              id="obs-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-[36px]"
            >
              Directo a OBS sin capturar ventanas
            </h2>

            <p className="mt-3 text-[15px] leading-[1.6] text-[#9a9ab0] sm:text-[16px]">
              El servidor local integrado transmite tus overlays directo como{' '}
              <span className="font-medium text-white">Browser Source</span> a
              resolución nativa, ya sea toda tu pantalla junta o un módulo puntual.
            </p>

            {/* Local Server Endpoint Pill */}
            <div className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#151516] px-3 py-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#268bfc]"
              />
              <code className="font-mono text-[12px] text-white">
                127.0.0.1:8791/stream
              </code>
              <span className="border-l border-white/[0.08] pl-2.5 text-[11.5px] text-[#9a9ab0]">
                Browser Source
              </span>
            </div>

            {/* Concise Engineering Points */}
            <ul className="m-0 mt-7 list-none space-y-4 p-0">
              {OBS_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <li key={feature.title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#1e1e1f] text-[#4aa3ff]">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-[1.55] text-[#9a9ab0]">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right Column: Real Hub Stream Screenshot */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-1.5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:p-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#4aa3ff]/35 to-transparent"
              />
              <div className="overflow-hidden rounded-lg border border-white/[0.06] bg-[#0d0d0e]">
                <img
                  src="/images/hub/stream-dark.png"
                  alt="Configuración de Stream para OBS en El Hub mostrando el link local de Browser Source y control individual por overlay"
                  width={1800}
                  height={1127}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
