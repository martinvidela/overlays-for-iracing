import { motion, useReducedMotion } from 'framer-motion'
import { Cpu, Feather, Gauge, PowerOff } from 'lucide-react'
import { useLanguage } from '../i18n'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const CORE_INDICES = Array.from({ length: 16 }, (_, i) => i)

export function PerformanceSection() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useLanguage()

  const cardMotion = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        }

  return (
    <section
      id="rendimiento"
      aria-labelledby="performance-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-[#151516] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle technical grid texture */}
      <div
        aria-hidden="true"
        className="tech-grid-pattern pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
            {t.performance.eyebrow}
          </p>
          <h2
            id="performance-heading"
            className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-[36px]"
          >
            {t.performance.heading}
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0] sm:text-[16px]">
            {t.performance.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1 (Main Large): Measured in a real race */}
          <motion.article
            {...cardMotion(0)}
            className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-6 transition-colors duration-150 hover:border-white/[0.14] sm:p-7 md:col-span-2 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#9a9ab0]">
                  <Cpu className="h-4 w-4 text-[#4aa3ff]" />
                  {t.performance.card1.tag}
                </span>
                <span className="rounded border border-white/[0.08] bg-[#151516] px-2.5 py-0.5 font-mono text-[11px] text-[#9a9ab0]">
                  {t.performance.card1.specPill}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white tabular-nums sm:text-5xl">
                  9%
                </span>
                <span className="text-[15px] font-medium text-[#9a9ab0] sm:text-[16px]">
                  {t.performance.card1.unitLead}{' '}
                  <strong className="font-semibold text-white">
                    {t.performance.card1.unitHighlight}
                  </strong>
                </span>
              </div>

              <p className="mt-3 max-w-xl text-[14.5px] leading-[1.6] text-[#9a9ab0]">
                {t.performance.card1.bodyPart1}
                <span className="font-medium text-white">
                  {t.performance.card1.bodyCars}
                </span>
                {t.performance.card1.bodyAnd}
                <span className="font-medium text-white">
                  {t.performance.card1.bodyOverlays}
                </span>
                {t.performance.card1.bodyPart2}
              </p>
            </div>

            {/* Technical 16-Core Load Schematic */}
            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#0d0d0e] p-4">
              <div className="flex items-center justify-between text-[11.5px] text-[#9a9ab0]">
                <span className="font-mono">{t.performance.card1.coreTitle}</span>
                <span className="font-mono text-white tabular-nums">
                  {t.performance.card1.coreTotal}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-16"
              >
                {CORE_INDICES.map((core) => {
                  const isActiveCore = core === 0
                  return (
                    <div key={core} className="flex flex-col items-center gap-1">
                      <div className="relative flex h-11 w-full items-end overflow-hidden rounded-[3px] border border-white/[0.07] bg-[#151516] p-0.5">
                        <div
                          className={`w-full rounded-[2px] ${
                            isActiveCore
                              ? 'h-[14%] bg-gradient-to-t from-[#1c62c9] to-[#4aa3ff]'
                              : 'h-[2px] bg-white/[0.06]'
                          }`}
                        />
                      </div>
                      <span
                        className={`font-mono text-[9.5px] tabular-nums ${
                          isActiveCore ? 'text-[#4aa3ff]' : 'text-[#9a9ab0]/50'
                        }`}
                      >
                        {isActiveCore ? '9%' : '0%'}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.article>

          {/* Card 2: 1 ms per frame */}
          <motion.article
            {...cardMotion(0.06)}
            className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-6 transition-colors duration-150 hover:border-white/[0.14] sm:p-7 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
            />
            <div>
              <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#9a9ab0]">
                <Gauge className="h-4 w-4 text-[#4aa3ff]" />
                {t.performance.card2.tag}
              </span>

              <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white tabular-nums sm:text-[34px]">
                1 ms{' '}
                <span className="text-xl font-semibold text-[#9a9ab0]">
                  {t.performance.card2.perFrame}
                </span>
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#9a9ab0]">
                {t.performance.card2.description}
              </p>
            </div>

            {/* Frame Budget Technical Meter */}
            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#0d0d0e] p-4">
              <div className="flex items-center justify-between font-mono text-[11.5px]">
                <span className="text-white">{t.performance.card2.calcLabel}</span>
                <span className="text-[#9a9ab0]">
                  {t.performance.card2.windowLabel}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full border border-white/[0.07] bg-[#151516]"
              >
                <div className="w-[6%] rounded-full bg-gradient-to-r from-[#268bfc] to-[#4aa3ff]" />
              </div>
              <p className="mt-2 font-mono text-[11px] text-[#9a9ab0]">
                {t.performance.card2.budgetFree}
              </p>
            </div>
          </motion.article>

          {/* Card 3: Zero idle overhead */}
          <motion.article
            {...cardMotion(0.12)}
            className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-6 transition-colors duration-150 hover:border-white/[0.14] sm:p-7 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
            />
            <div>
              <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#9a9ab0]">
                <PowerOff className="h-4 w-4 text-[#4aa3ff]" />
                {t.performance.card3.tag}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-[22px]">
                {t.performance.card3.heading}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#9a9ab0]">
                {t.performance.card3.description}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-[#151516] px-3 py-2 font-mono text-[11.5px]">
                <span className="text-[#9a9ab0]">
                  {t.performance.card3.statOffLabel}
                </span>
                <span className="text-white">
                  {t.performance.card3.statOffValue}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-[#151516] px-3 py-2 font-mono text-[11.5px]">
                <span className="text-[#9a9ab0]">
                  {t.performance.card3.statMinLabel}
                </span>
                <span className="text-white">
                  {t.performance.card3.statMinValue}
                </span>
              </div>
            </div>
          </motion.article>

          {/* Card 4: Lightweight & hassle-free */}
          <motion.article
            {...cardMotion(0.18)}
            className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] p-6 transition-colors duration-150 hover:border-white/[0.14] sm:p-7 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
            />
            <div>
              <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#9a9ab0]">
                <Feather className="h-4 w-4 text-[#4aa3ff]" />
                {t.performance.card4.tag}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-[22px]">
                {t.performance.card4.heading}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#9a9ab0]">
                {t.performance.card4.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {t.performance.card4.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/[0.07] bg-[#151516] px-2.5 py-1.5 font-mono text-[11.5px] text-[#9a9ab0]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
