import { useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

type SignalStateId = 'verde' | 'amarillo' | 'ambar-rojo' | 'azul' | 'violeta'

interface SignalOverlayPreview {
  src: string
  name: string
  width: number
  height: number
}

interface SignalState {
  id: SignalStateId
  colorLabel: string
  meaningTitle: string
  description: string
  dots: readonly string[]
  overlays: readonly SignalOverlayPreview[]
  watchHint: string
}

const SIGNAL_STATES: readonly SignalState[] = [
  {
    id: 'verde',
    colorLabel: 'Verde',
    meaningTitle: 'Ritmo y nafta OK',
    description: 'Bajaste tu vuelta o llegás cómodo al final.',
    dots: ['#1adb63'],
    overlays: [
      {
        src: '/images/overlays/delta@2x.png',
        name: 'Delta',
        width: 677,
        height: 172,
      },
    ],
    watchHint:
      'Mirá el -0.31 y la barra verde en Delta: confirmás en una décima de segundo que venís bajando tu mejor vuelta y que el ritmo es sólido.',
  },
  {
    id: 'amarillo',
    colorLabel: 'Amarillo',
    meaningTitle: 'Alerta en pista',
    description: 'Bandera amarilla en sector o activación de ABS.',
    dots: ['#ffd23f'],
    overlays: [
      {
        src: '/images/overlays/flags@2x.png',
        name: 'Flags',
        width: 265,
        height: 180,
      },
    ],
    watchHint:
      'Flags aísla la bandera amarilla junto al sector exacto (S2) para que levantes o prepares la trazada sin leer texto de más.',
  },
  {
    id: 'ambar-rojo',
    colorLabel: 'Ámbar / Rojo',
    meaningTitle: 'Acción inmediata',
    description: 'Ventana de boxes, falta nafta o PIT NOW.',
    dots: ['#f2a93b', '#fd3a53'],
    overlays: [
      {
        src: '/images/overlays/pit@2x.png',
        name: 'Pit',
        width: 497,
        height: 250,
      },
      {
        src: '/images/overlays/fuel@2x.png',
        name: 'Fuel',
        width: 577,
        height: 304,
      },
    ],
    watchHint:
      'En Pit ubicás la marca de frenado (BRAKE AT 24 m) antes del cajón; en Fuel controlás la ventana de parada y la recarga exacta cuando el margen se acorta.',
  },
  {
    id: 'azul',
    colorLabel: 'Azul',
    meaningTitle: 'Tu posición',
    description: 'Te ubica al instante en el mapa entre el tráfico.',
    dots: ['#4a9df8'],
    overlays: [
      {
        src: '/images/overlays/track-map@2x.png',
        name: 'Track Map',
        width: 658,
        height: 274,
      },
    ],
    watchHint:
      'Tu marcador resaltado en azul te separa de inmediato del pelotón en Track Map para leer tráfico y elegir en qué hueco volver a pista.',
  },
  {
    id: 'violeta',
    colorLabel: 'Violeta',
    meaningTitle: 'Vuelta rápida',
    description: 'Referencia inmediata del mejor registro de la sesión.',
    dots: ['#c47cf5'],
    overlays: [
      {
        src: '/images/overlays/stint-analyzer@2x.png',
        name: 'Stint Analyzer',
        width: 410,
        height: 510,
      },
    ],
    watchHint:
      'Sobre el fondo neutro del Stint Analyzer, tus vueltas personales y la vuelta rápida absoluta de la sesión se distinguen sin perder lectura en stints largos.',
  },
] as const

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const GRID_TECH_BACKGROUND = {
  backgroundImage:
    'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
  backgroundSize: '24px 24px',
} as const

export function ColorSystemSection() {
  const [activeStateId, setActiveStateId] = useState<SignalStateId>('verde')
  const shouldReduceMotion = useReducedMotion()

  const activeState =
    SIGNAL_STATES.find((s) => s.id === activeStateId) ?? SIGNAL_STATES[0]

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SIGNAL_STATES.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SIGNAL_STATES.length) % SIGNAL_STATES.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = SIGNAL_STATES.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const next = SIGNAL_STATES[nextIndex]
      setActiveStateId(next.id)
      document.getElementById(`signal-tab-${next.id}`)?.focus()
    }
  }

  return (
    <section
      aria-labelledby="color-system-heading"
      className="border-t border-white/[0.06] bg-[#151516] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10"
        >
          {/* Left Column: Short Intro + 5 Interactive Track States */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
                Lectura en carrera
              </p>
              <h2
                id="color-system-heading"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-[32px]"
              >
                El color solo aparece cuando hay que actuar
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0]">
                Fondo oscuro neutro, números grandes y cero decoración innecesaria.
                Elegí un estado para ver cómo responde cada overlay en pista:
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Estados visuales de los overlays"
              aria-orientation="vertical"
              className="mt-6 flex flex-col gap-2"
            >
              {SIGNAL_STATES.map((state, index) => {
                const isSelected = state.id === activeState.id
                return (
                  <button
                    key={state.id}
                    id={`signal-tab-${state.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`signal-panel-${state.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveStateId(state.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`group relative flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] ${
                      isSelected
                        ? 'border-white/[0.16] bg-[#1e1e1f] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)]'
                        : 'border-white/[0.06] bg-[#1e1e1f]/35 hover:border-white/[0.12] hover:bg-[#1e1e1f]/70'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-3 left-0 w-[2px] rounded-r bg-[#268bfc]"
                      />
                    )}

                    {/* Color Dot(s) */}
                    <span
                      aria-hidden="true"
                      className="mt-1.5 flex shrink-0 items-center gap-1"
                    >
                      {state.dots.map((dotColor) => (
                        <span
                          key={dotColor}
                          className="h-2.5 w-2.5 rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.06)]"
                          style={{ backgroundColor: dotColor }}
                        />
                      ))}
                    </span>

                    <span className="min-w-0">
                      <span className="block text-[14px] font-semibold tracking-[-0.01em] text-white">
                        {state.colorLabel}{' '}
                        <span className="font-normal text-[#9a9ab0]">—</span>{' '}
                        {state.meaningTitle}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-[1.45] text-[#9a9ab0]">
                        {state.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column: Dark Overlay Preview Stage + Reading Legend */}
          <div
            id={`signal-panel-${activeState.id}`}
            role="tabpanel"
            aria-labelledby={`signal-tab-${activeState.id}`}
            className="flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)] lg:col-span-7"
          >
            {/* Subtle Header Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#18181a] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex items-center gap-1">
                  {activeState.dots.map((dotColor) => (
                    <span
                      key={dotColor}
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  ))}
                </span>
                <span className="text-[13px] font-medium text-white">
                  {activeState.meaningTitle}
                </span>
              </div>

              <span className="text-[12px] font-medium text-[#9a9ab0]">
                {activeState.overlays.map((o) => o.name).join(' + ')}
              </span>
            </div>

            {/* Dark Technical Overlay Stage (#0d0d0e) */}
            <div
              style={GRID_TECH_BACKGROUND}
              className="relative flex min-h-[290px] flex-1 items-center justify-center overflow-hidden bg-[#0d0d0e] p-6 sm:min-h-[360px] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_42%,rgba(13,13,14,0.7)_100%)]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeState.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className={
                    activeState.overlays.length > 1
                      ? 'relative z-10 grid w-full grid-cols-1 items-center justify-items-center gap-5 sm:grid-cols-2'
                      : 'relative z-10 flex w-full items-center justify-center'
                  }
                >
                  {activeState.overlays.map((overlay) => (
                    <img
                      key={overlay.src}
                      src={overlay.src}
                      alt={`Overlay ${overlay.name} mostrando estado ${activeState.colorLabel}`}
                      width={overlay.width}
                      height={overlay.height}
                      loading="lazy"
                      decoding="async"
                      className={
                        activeState.overlays.length > 1
                          ? 'max-h-[165px] max-w-full object-contain drop-shadow-[0_14px_32px_rgba(0,0,0,0.85)] select-none sm:max-h-[250px]'
                          : 'max-h-[245px] max-w-full object-contain drop-shadow-[0_14px_32px_rgba(0,0,0,0.85)] select-none sm:max-h-[285px]'
                      }
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Reading Legend */}
            <div className="border-t border-white/[0.08] bg-[#151516]/90 px-4 py-3.5 sm:px-5">
              <p className="text-[13.5px] leading-[1.55] text-[#9a9ab0]">
                <span className="font-medium text-white">Qué mirar:</span>{' '}
                {activeState.watchHint}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
