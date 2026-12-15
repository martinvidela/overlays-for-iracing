import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { LATEST_RELEASE_URL, WINDOWS_DOWNLOAD_URL } from '../hooks/useLatestRelease'
import { useLanguage } from '../i18n'

interface HeroProps {
  version: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const HERO_GRID_STYLE = {
  backgroundImage:
    'linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)',
  backgroundSize: '38px 38px',
  maskImage:
    'radial-gradient(ellipse 80% 70% at 50% 42%, #000 20%, transparent 85%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 80% 70% at 50% 42%, #000 20%, transparent 85%)',
} as const

export function Hero({ version }: HeroProps) {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useLanguage()

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        }

  return (
    <section className="relative overflow-hidden bg-[#151516] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-20">
      {/* Fine radial-masked technical grid background at 0.035 opacity */}
      <div
        aria-hidden="true"
        style={HERO_GRID_STYLE}
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      {/* Ambient Glow #1a: Soft blue radial glow behind headline column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-[340px] w-[520px] max-w-full rounded-full bg-[#268bfc]/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column (lg:col-span-5): Left-Aligned Copy & CTAs */}
          <div className="text-left lg:col-span-5">
            {/* Top Pill: Halfsec v0.2.0 • 100% Free for iRacing */}
            <motion.div {...fadeUp(0)} className="flex justify-start">
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/[0.08] bg-[#1e1e1f]/90 px-3.5 py-1 text-[12px] font-medium text-[#9a9ab0] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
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
                <span className="font-medium text-white">{t.hero.pillFree}</span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.05)}
              className="mt-5 font-display text-[36px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[46px] lg:text-[44px] xl:text-[52px]"
            >
              {t.hero.headlineLine1}{' '}
              <span className="block">{t.hero.headlineLine2}</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.1)}
              className="mt-4 max-w-xl text-[15.5px] leading-[1.6] font-normal text-[#9a9ab0] sm:text-[17px]"
            >
              <span className="font-medium text-white/95">{t.hero.tagline}</span>{' '}
              {t.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.15)}
              className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href={WINDOWS_DOWNLOAD_URL}
                className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-[#268bfc] px-5 text-[14.5px] font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_12px_rgba(38,139,252,0.25)] transition-all duration-150 hover:bg-[#3895ff] active:bg-[#1e7ce8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc]"
              >
                <Download className="h-4 w-4 shrink-0 stroke-[2.25]" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#overlays"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#1e1e1f] px-5 text-[14.5px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:border-white/[0.16] hover:bg-[#252527] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-[#9a9ab0]" />
              </a>
            </motion.div>

            {/* Technical specs & release notes micro-copy */}
            <motion.p
              {...fadeUp(0.2)}
              className="mt-4 text-[12.5px] leading-relaxed text-[#9a9ab0]"
            >
              <span>
                <span className="font-medium text-white/90">{t.hero.reqFree}</span>{' '}
                • {t.hero.reqSpecs}
              </span>{' '}
              <a
                href={LATEST_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block whitespace-nowrap text-[#9a9ab0] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50"
              >
                {t.hero.releaseNotes}
              </a>
            </motion.p>
          </div>

          {/* Right Column (lg:col-span-7): Full Uncropped Cockpit & Overlays View */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
            className="relative lg:col-span-7"
          >
            {/* Ambient Glow #1b: Soft radial blue glow behind in-game capture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[#268bfc]/[0.11] blur-3xl"
            />

            {/* Thin Precision Frame (rounded-lg border border-white/10) */}
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0e] shadow-[0_28px_80px_-18px_rgba(0,0,0,0.92)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#268bfc]/35 to-transparent"
              />

              <img
                src="/images/in-game/overlays-in-game.png"
                alt={t.hero.imageAlt}
                width={1920}
                height={1140}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
