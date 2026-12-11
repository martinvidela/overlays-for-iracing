import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { LATEST_RELEASE_URL, WINDOWS_DOWNLOAD_URL } from '../hooks/useLatestRelease'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: EASE_OUT },
        }

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      {/* Subtle architectural top ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(38,139,252,0.09),transparent_75%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Copy & CTAs */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            {...fadeUp(0)}
            className="font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[48px] md:text-[58px] lg:text-[62px]"
          >
            Telemetría clara.{' '}
            <span className="block sm:inline">Cero distracción.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.07)}
            className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.6] font-normal text-[#9a9ab0] sm:mt-6 sm:text-[18px] md:text-[19px]"
          >
            16 overlays nativos para iRacing. Leen directo de la memoria compartida a
            60 Hz, consumen menos del 1% de tu CPU y se configuran en segundos.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.14)}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5"
          >
            <a
              href={WINDOWS_DOWNLOAD_URL}
              className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-lg bg-[#268bfc] px-6 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_10px_rgba(38,139,252,0.22)] transition-all duration-150 hover:bg-[#3895ff] active:bg-[#1e7ce8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] sm:w-auto"
            >
              <Download className="h-4 w-4 stroke-[2.25]" />
              <span>Descargar para Windows</span>
            </a>

            <a
              href="#overlays"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#1e1e1f] px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:border-white/[0.16] hover:bg-[#252527] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] sm:w-auto"
            >
              <span>Ver los 16 overlays</span>
              <ArrowDownRight className="h-4 w-4 text-[#9a9ab0]" />
            </a>
          </motion.div>

          {/* Technical specs & release notes micro-copy */}
          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 text-[12.5px] leading-relaxed text-[#9a9ab0] sm:text-[13px]"
          >
            <span>
              Windows 10/11 • 158 MB ZIP • Descomprimí, abrí{' '}
              <span className="font-medium text-white/85">Overlays for iRacing.exe</span>{' '}
              y se actualiza sola.
            </span>{' '}
            <a
              href={LATEST_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block whitespace-nowrap text-[#9a9ab0] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50"
            >
              Ver notas de la versión
            </a>
          </motion.p>
        </div>

        {/* Hero Visual Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT }}
          className="relative mt-12 sm:mt-14 lg:mt-16"
        >
          {/* Soft brand blue glow behind the screenshot container */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-6 -z-10 mx-auto max-w-5xl rounded-[32px] bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,rgba(74,163,255,0.16),rgba(28,98,201,0.06)_55%,transparent_80%)] blur-2xl"
          />

          {/* Precision Container */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-1.5 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] sm:rounded-2xl sm:p-2">
            {/* Subtle top accent specular highlight (#4aa3ff -> #1c62c9 key detail) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#4aa3ff]/45 to-transparent"
            />

            <div className="overflow-hidden rounded-lg border border-white/[0.06] bg-[#151516] sm:rounded-xl">
              <img
                src="/images/in-game/overlays-in-game.png"
                alt="Vista en pista de Overlays for iRacing mostrando Standings, Clima, Stint, Mapa de pista, Inputs, Combustible y Relative"
                width={1920}
                height={1140}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full select-none"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
