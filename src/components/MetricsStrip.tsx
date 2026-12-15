import { motion, useReducedMotion } from 'framer-motion'

const METRICS = [
  {
    value: '< 1% CPU',
    label: 'en CPUs de 16 núcleos',
  },
  {
    value: '1 ms',
    label: 'cálculo por cuadro',
  },
  {
    value: '60 Hz',
    label: 'lectura directa de memoria',
  },
  {
    value: '471',
    label: 'pistas dibujadas · las nuevas en tu 1ª vuelta',
  },
] as const

const CELL_BORDERS = [
  'border-b border-r border-white/[0.08] md:border-b-0',
  'border-b border-white/[0.08] md:border-b-0 md:border-r',
  'border-r border-white/[0.08]',
  '',
] as const

export function MetricsStrip() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Métricas clave de rendimiento"
      className="border-y border-white/[0.08] bg-[#1e1e1f]/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.dl
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 grid grid-cols-2 md:grid-cols-4"
        >
          {METRICS.map((metric, index) => (
            <div
              key={metric.value}
              className={`flex flex-col-reverse items-center justify-center px-4 py-6 text-center sm:px-6 sm:py-8 ${CELL_BORDERS[index]}`}
            >
              <dt className="mt-1.5 text-[12.5px] font-normal text-[#9a9ab0] sm:text-[13.5px]">
                {metric.label}
              </dt>
              <dd className="m-0 font-display text-2xl font-bold tracking-[-0.025em] text-white tabular-nums sm:text-[28px] lg:text-[32px]">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
