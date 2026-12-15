import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { LATEST_RELEASE_URL, WINDOWS_DOWNLOAD_URL } from '../hooks/useLatestRelease'

interface HeroProps {
  version: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const HERO_GRID_STYLE = {
  backgroundImage:
    'linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)',
  backgroundSize: '38px 38px',
  maskImage:
    'radial-gradient(ellipse 75% 65% at 50% 24%, #000 18%, transparent 80%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 75% 65% at 50% 24%, #000 18%, transparent 80%)',
} as const

export function Hero({ version }: HeroProps) {
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        }

  return (
    <section className="relative overflow-hidden bg-[#151516] pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16">
      {/* Fine radial-masked technical grid background at 0.035 opacity */}
      <div
        aria-hidden="true"
        style={HERO_GRID_STYLE}
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      {/* Ambient Glow #1a: Soft blue radial glow behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 h-[320px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[#268bfc]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Copy & CTAs */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Top Pill: Halfsec v0.2.0 • 100% Gratis para iRacing */}
          <motion.div {...fadeUp(0)} className="flex justify-center">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/[0.08] bg-[#1e1e1f]/90 px-3.5 py-1 text-[12px] font-medium text-[#9a9ab0] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#268bfc]"
              />
              <span>
                Halfsec{' '}
                <span className="font-mono text-white tabular-nums">{version}</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <span className="font-medium text-white">
                100% Gratis para iRacing
              </span>
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.05)}
            className="mt-4 font-display text-[34px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[48px] md:text-[54px] lg:text-[58px]"
          >
            Telemetría clara.{' '}
            <span className="block sm:inline">Cero distracción.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.1)}
            className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.58] font-normal text-[#9a9ab0] sm:text-[17.5px]"
          >
            <span className="font-medium text-white/90">
              Leé la carrera en medio segundo.
            </span>{' '}
            16 overlays nativos que leen directo de la memoria compartida a 60 Hz,
            consumen menos del 1% de tu CPU y se configuran al instante.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.15)}
            className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-3.5"
          >
            <a
              href={WINDOWS_DOWNLOAD_URL}
              className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-lg bg-[#268bfc] px-6 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_12px_rgba(38,139,252,0.25)] transition-all duration-150 hover:bg-[#3895ff] active:bg-[#1e7ce8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] sm:w-auto"
            >
              <Download className="h-4 w-4 stroke-[2.25]" />
              <span>Descargar gratis para Windows</span>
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
            className="mt-3.5 text-[12.5px] leading-relaxed text-[#9a9ab0] sm:text-[13px]"
          >
            <span>
              <span className="font-medium text-white/90">
                100% gratis, sin suscripciones
              </span>{' '}
              • Windows 10/11 • 158 MB ZIP • Se actualiza sola.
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
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT }}
          className="relative mt-8 sm:mt-9 lg:mt-10"
        >
          {/* Ambient Glow #1b: Soft radial blue glow behind in-game capture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-6 -z-10 mx-auto max-w-5xl rounded-full bg-[#268bfc]/[0.11] blur-3xl"
          />

          {/* Pro Glass-Edge Precision Frame */}
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1f]/90 p-1.5 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.12)] sm:rounded-2xl sm:p-2">
            {/* Subtle crystal top-edge highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/30 to-transparent"
            />

            <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0d0d0e] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:rounded-xl">
              <img
                src="/images/in-game/overlays-in-game.png"
                alt="Vista en pista de Halfsec mostrando Standings, Clima, Stint, Mapa de pista, Inputs, Combustible y Relative"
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
