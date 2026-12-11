import { useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageSquare, Music2, Tv } from 'lucide-react'

type CategoryId = 'pista' | 'tu-auto' | 'ritmo-nafta' | 'carrera' | 'stream'

interface OverlayItem {
  id: string
  name: string
  description: string
  imageSrc?: string
  width?: number
  height?: number
  placeholderIcon?: 'chat' | 'music'
}

interface OverlayCategory {
  id: CategoryId
  label: string
  items: readonly OverlayItem[]
}

const OVERLAY_CATEGORIES: readonly OverlayCategory[] = [
  {
    id: 'pista',
    label: 'Pista',
    items: [
      {
        id: 'standings',
        name: 'Standings',
        description:
          'Soporte multiclase con SOF, iRating, diferencias por sector y paradas.',
        imageSrc: '/images/overlays/standings@2x.png',
        width: 1223,
        height: 674,
      },
      {
        id: 'relative',
        name: 'Relative',
        description:
          'Distancia en segundos a los autos cercanos, rezagados e incidentes.',
        imageSrc: '/images/overlays/relative@2x.png',
        width: 844,
        height: 398,
      },
      {
        id: 'radar',
        name: 'Radar',
        description:
          'Barras laterales de proximidad para correr puerta a puerta sin estorbar.',
        imageSrc: '/images/overlays/radar@2x.png',
        width: 977,
        height: 257,
      },
      {
        id: 'track-map',
        name: 'Track Map',
        description:
          'Posición en pista sobre 471 circuitos dibujados y sectores con amarilla.',
        imageSrc: '/images/overlays/track-map@2x.png',
        width: 630,
        height: 272,
      },
    ],
  },
  {
    id: 'tu-auto',
    label: 'Tu auto',
    items: [
      {
        id: 'pedals',
        name: 'Pedals',
        description:
          'Arcos de freno, acelerador y embrague con marcha, velocidad y volante.',
        imageSrc: '/images/overlays/pedals@2x.png',
        width: 365,
        height: 185,
      },
      {
        id: 'input-graph',
        name: 'Input Graph',
        description:
          'Trazo continuo a 60 Hz de pedales, modulación y activación de ABS.',
        imageSrc: '/images/overlays/input-graph@2x.png',
        width: 617,
        height: 185,
      },
      {
        id: 'car-bar',
        name: 'Car Bar',
        description:
          'Estado de limitador, luces y ABS con ajuste vivo de BB, TC y mapa.',
        imageSrc: '/images/overlays/car-bar@2x.png',
        width: 723,
        height: 77,
      },
      {
        id: 'pit',
        name: 'Pit',
        description:
          'Velocidad vs. límite de boxes, distancia al cajón y servicio pedido.',
        imageSrc: '/images/overlays/pit@2x.png',
        width: 497,
        height: 251,
      },
    ],
  },
  {
    id: 'ritmo-nafta',
    label: 'Ritmo y nafta',
    items: [
      {
        id: 'delta',
        name: 'Delta',
        description:
          'Barra en vivo contra tu mejor vuelta, último registro y tiempo proyectado.',
        imageSrc: '/images/overlays/delta@2x.png',
        width: 677,
        height: 173,
      },
      {
        id: 'fuel',
        name: 'Fuel',
        description:
          'Aprende consumo por auto y pista ignorando vueltas con amarilla o boxes.',
        imageSrc: '/images/overlays/fuel@2x.png',
        width: 577,
        height: 305,
      },
      {
        id: 'stint-analyzer',
        name: 'Stint Analyzer',
        description:
          'Vuelta a vuelta del stint con promedio, mejor registro e invalidadas.',
        imageSrc: '/images/overlays/stint-analyzer@2x.png',
        width: 410,
        height: 512,
      },
    ],
  },
  {
    id: 'carrera',
    label: 'Carrera',
    items: [
      {
        id: 'session',
        name: 'Session',
        description:
          'Tiempo restante, vueltas estimadas, reloj de sesión y barra de avance.',
        imageSrc: '/images/overlays/session@2x.png',
        width: 417,
        height: 169,
      },
      {
        id: 'flags',
        name: 'Flags',
        description:
          'Banderas de pista en tiempo real con indicador de sector afectado.',
        imageSrc: '/images/overlays/flags@2x.png',
        width: 268,
        height: 184,
      },
      {
        id: 'weather',
        name: 'Weather',
        description:
          'Temperatura de pista y aire con tendencia, goma acumulada y viento.',
        imageSrc: '/images/overlays/weather@2x.png',
        width: 385,
        height: 410,
      },
    ],
  },
  {
    id: 'stream',
    label: 'Stream',
    items: [
      {
        id: 'twitch-chat',
        name: 'Chat de Twitch',
        description:
          'Leé el chat de tu canal en pista o sumalo como fuente limpia en OBS.',
        placeholderIcon: 'chat',
      },
      {
        id: 'music',
        name: 'Music',
        description:
          'Mostrá el tema y artista en reproducción en Windows para tu stream.',
        placeholderIcon: 'music',
      },
    ],
  },
] as const

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const GRID_TECH_BACKGROUND = {
  backgroundImage:
    'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
  backgroundSize: '24px 24px',
} as const

export function OverlaysShowcase() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('pista')
  const shouldReduceMotion = useReducedMotion()

  const currentCategory =
    OVERLAY_CATEGORIES.find((cat) => cat.id === activeCategory) ?? OVERLAY_CATEGORIES[0]

  const gridColsClass =
    currentCategory.items.length === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2'

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % OVERLAY_CATEGORIES.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + OVERLAY_CATEGORIES.length) % OVERLAY_CATEGORIES.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = OVERLAY_CATEGORIES.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextCategory = OVERLAY_CATEGORIES[nextIndex]
      setActiveCategory(nextCategory.id)
      const nextButton = document.getElementById(`overlay-tab-${nextCategory.id}`)
      nextButton?.focus()
    }
  }

  return (
    <section
      id="overlays"
      aria-labelledby="overlays-heading"
      className="scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Segmented Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
              Los 16 overlays
            </p>
            <h2
              id="overlays-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-[36px]"
            >
              Cada dato en su lugar
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0] sm:text-[16px]">
              Activá solo los módulos que usás en pista. Todos mantienen la misma
              escala visual y se configuran por categoría.
            </p>
          </div>

          {/* Technical Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Categorías de overlays"
            className="inline-flex max-w-full flex-wrap items-center gap-1 self-start rounded-md border border-white/[0.08] bg-[#1e1e1f] p-1 lg:self-end"
          >
            {OVERLAY_CATEGORIES.map((category, index) => {
              const isSelected = category.id === activeCategory
              return (
                <button
                  key={category.id}
                  id={`overlay-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`overlay-panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative inline-flex items-center gap-2 rounded-[4px] px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] sm:px-3.5 ${
                    isSelected ? 'text-white' : 'text-[#9a9ab0] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="overlay-category-indicator"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 36 }
                      }
                      className="absolute inset-0 rounded-[4px] border border-white/[0.1] bg-[#151516] shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums transition-colors ${
                      isSelected ? 'text-[#4aa3ff]' : 'text-[#9a9ab0]/70'
                    }`}
                  >
                    {category.items.length}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Grid Panel */}
        <div className="mt-8 sm:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              id={`overlay-panel-${currentCategory.id}`}
              role="tabpanel"
              aria-labelledby={`overlay-tab-${currentCategory.id}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className={`grid gap-4 ${gridColsClass}`}
            >
              {currentCategory.items.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] transition-colors duration-150 hover:border-white/[0.14]"
                >
                  {/* Dark Technical Preview Surface (#0d0d0e + subtle grid) */}
                  <div
                    style={GRID_TECH_BACKGROUND}
                    className="relative flex h-[235px] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#0d0d0e] p-5 sm:h-[268px] sm:p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(13,13,14,0.65)_100%)]"
                    />

                    {item.imageSrc ? (
                      <img
                        src={item.imageSrc}
                        alt={`Overlay ${item.name} de Overlays for iRacing`}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)] select-none"
                      />
                    ) : (
                      <div className="relative z-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-white/[0.12] bg-[#151516]/90 px-6 py-5 text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.08] bg-[#1e1e1f] text-[#9a9ab0]">
                          {item.placeholderIcon === 'chat' ? (
                            <MessageSquare className="h-4 w-4" />
                          ) : (
                            <Music2 className="h-4 w-4" />
                          )}
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1.5 rounded border border-white/[0.08] bg-[#1e1e1f] px-2.5 py-1 text-[12px] font-medium text-white/90">
                          <Tv className="h-3.5 w-3.5 text-[#4aa3ff]" />
                          Disponible en el Hub / OBS
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Overlay Title + 1-line Value Description */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9a9ab0]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
