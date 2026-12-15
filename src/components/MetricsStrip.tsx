import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n'

const CELL_BORDERS = [
  'border-b border-r border-white/[0.08] md:border-b-0',
  'border-b border-white/[0.08] md:border-b-0 md:border-r',
  'border-r border-white/[0.08]',
  '',
] as const

export function MetricsStrip() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useLanguage()

  return (
    <section
      aria-label={t.metrics.sectionAria}
      className="border-y border-white/[0.06] bg-[#101216]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.dl
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 grid grid-cols-2 md:grid-cols-4"
        >
          {t.metrics.items.map((metric, index) => (
            <div
              key={metric.value}
              className={`flex flex-col-reverse items-center justify-center px-4 py-6 text-center sm:px-6 sm:py-7 ${CELL_BORDERS[index]}`}
            >
              <dt className="mt-1.5 text-[12.5px] font-normal text-[#9a9ab0] sm:text-[13.5px]">
                {metric.label}
              </dt>
              <dd className="m-0 font-display text-2xl font-bold tracking-[-0.025em] text-white tabular-nums sm:text-[28px] lg:text-[30px]">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
