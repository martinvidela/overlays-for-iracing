import { motion, useReducedMotion } from 'framer-motion'
import { Download } from 'lucide-react'
import { LATEST_RELEASE_URL } from '../hooks/useLatestRelease'

interface FinalCtaSectionProps {
  version: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function FinalCtaSection({ version }: FinalCtaSectionProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1e1e1f] px-6 py-12 text-center shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)] sm:px-12 sm:py-14"
        >
          {/* Subtle top specular accent line (#4aa3ff -> #1c62c9) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#4aa3ff]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(38,139,252,0.12),transparent_75%)]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <img
              src="/images/logo/icon-256.png"
              alt="Halfsec"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-16 rounded-2xl shadow-[0_12px_28px_-8px_rgba(38,139,252,0.35)] select-none"
            />

            <h2
              id="final-cta-heading"
              className="mt-6 font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-[38px]"
            >
              Probala en tu próxima carrera
            </h2>

            <div className="mt-7 flex justify-center">
              <a
                href={LATEST_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-[#268bfc] px-6 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_10px_rgba(38,139,252,0.25)] transition-all duration-150 hover:bg-[#3895ff] active:bg-[#1e7ce8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc]"
              >
                <Download className="h-4 w-4 stroke-[2.25]" />
                <span>Descargar última versión</span>
                <span className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[11.5px] tabular-nums text-white/90">
                  {version}
                </span>
              </a>
            </div>

            <p className="mt-4 text-[13px] leading-relaxed text-[#9a9ab0]">
              Windows 10 / 11 • 160 MB ZIP • Sin permisos de administrador
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
