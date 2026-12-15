import { motion, useReducedMotion } from 'framer-motion'
import { Headset } from 'lucide-react'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function UpcomingTeaserSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="upcoming-heading"
      className="bg-[#101216] pb-10 sm:pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mx-auto max-w-3xl rounded-xl border border-white/[0.08] bg-[#1e1e1f]/55 p-5 sm:px-7 sm:py-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#151516] text-[#4aa3ff]"
            >
              <Headset className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-md border border-white/[0.1] bg-[#151516] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4aa3ff]">
                  Próximamente
                </span>
                <h2
                  id="upcoming-heading"
                  className="font-display text-[17px] font-bold tracking-[-0.015em] text-white sm:text-[18px]"
                >
                  Ingeniero de carrera con IA por radio
                </h2>
              </div>

              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9a9ab0]">
                Hablale por radio en medio de la carrera para consultar ritmo, nafta
                o estrategia sin sacar la vista de la pista.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
