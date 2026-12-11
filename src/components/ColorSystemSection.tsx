import { motion, useReducedMotion } from 'framer-motion'

interface ColorToken {
  hex: string
  role: string
  detail?: string
}

const COLOR_TOKENS: readonly ColorToken[] = [
  {
    hex: '#ffffff',
    role: 'Valores / números',
  },
  {
    hex: '#9a9ab0',
    role: 'Etiquetas',
  },
  {
    hex: '#1adb63',
    role: 'Bien',
    detail: 'vuelta personal, nafta OK',
  },
  {
    hex: '#fd3a53',
    role: 'Crítico',
    detail: 'PIT NOW, pérdida',
  },
  {
    hex: '#f2a93b',
    role: 'Atención',
    detail: 'entrar a boxes, falta nafta',
  },
  {
    hex: '#ffd23f',
    role: 'Amarillo',
    detail: 'bandera, ABS',
  },
  {
    hex: '#4a9df8',
    role: 'Info / Vos en el mapa',
  },
  {
    hex: '#c47cf5',
    role: 'Vuelta más rápida',
  },
] as const

const BASE_PRINCIPLES = [
  'Fondo negro al 80%',
  'Números grandes tabulares',
  'Cero ruido visual',
] as const

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function ColorSystemSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="color-system-heading"
      className="border-t border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          {/* Compact Technical Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
                Guía de lectura en pista
              </p>
              <h2
                id="color-system-heading"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-[32px]"
              >
                El color solo aparece cuando hay que actuar
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0]">
                Cada overlay descansa sobre un fondo negro al 80% de opacidad con
                números grandes y cero ruido visual, para leer la telemetría de reojo
                sin fatiga en stints largos.
              </p>
            </div>

            {/* Compact Design Spec Pills */}
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:justify-end">
              {BASE_PRINCIPLES.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/[0.08] bg-[#1e1e1f] px-3 py-1.5 text-[12.5px] font-medium text-[#9a9ab0]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 8 Exact Tokens Matrix */}
          <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08]">
            <dl className="m-0 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
              {COLOR_TOKENS.map((token) => (
                <div
                  key={token.hex}
                  className="flex items-start gap-3.5 bg-[#1e1e1f] p-4 sm:p-5"
                >
                  {/* Dark 80% Simulation Well */}
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#0d0d0e]"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                      style={{ backgroundColor: token.hex }}
                    />
                  </div>

                  {/* Hex + Single Function */}
                  <div className="min-w-0">
                    <dt className="font-mono text-[12px] leading-none font-medium tracking-[0.02em] text-[#9a9ab0]">
                      {token.hex}
                    </dt>
                    <dd className="m-0 mt-1.5 text-[13.5px] leading-[1.4] font-medium text-white">
                      {token.role}
                      {token.detail ? (
                        <span className="font-normal text-[#9a9ab0]">
                          {' '}
                          ({token.detail})
                        </span>
                      ) : null}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
