import { useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

type CategoryId = 'pista' | 'tu-auto' | 'ritmo-nafta' | 'carrera' | 'stream'

interface OverlayVariant {
  id: string
  label: string
  imageSrc: string
  width: number
  height: number
}

interface OverlayItem {
  id: string
  name: string
  description: string
  imageSrc: string
  width: number
  height: number
  variants?: readonly OverlayVariant[]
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
          'Soporte multiclase y por equipos con SOF, iRating, diferencias por sector y paradas.',
        imageSrc: '/images/overlays/standings@2x.png',
        width: 1262,
        height: 712,
      },
      {
        id: 'relative',
        name: 'Relative',
        description:
          'Distancia en segundos a los autos cercanos, rezagados e incidentes.',
        imageSrc: '/images/overlays/relative@2x.png',
        width: 868,
        height: 437,
      },
      {
        id: 'radar',
        name: 'Radar',
        description:
          'Barras laterales de proximidad para correr puerta a puerta sin estorbar.',
        imageSrc: '/images/overlays/radar@2x.png',
        width: 977,
        height: 256,
      },
      {
        id: 'track-map',
        name: 'Track Map',
        description:
          '471 pistas ya dibujadas; las que falten se dibujan solas en tu primera vuelta.',
        imageSrc: '/images/overlays/track-map@2x.png',
        width: 658,
        height: 274,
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
        width: 364,
        height: 184,
      },
      {
        id: 'input-graph',
        name: 'Input Graph',
        description:
          'Trazo continuo a 60 Hz de pedales, modulación y activación de ABS.',
        imageSrc: '/images/overlays/input-graph@2x.png',
        width: 616,
        height: 184,
      },
      {
        id: 'car-bar',
        name: 'Car Bar',
        description:
          'Estado de limitador, luces y ABS con ajuste vivo de BB, TC y mapa.',
        imageSrc: '/images/overlays/car-bar@2x.png',
        width: 723,
        height: 76,
      },
      {
        id: 'pit',
        name: 'Pit',
        description:
          'Velocidad vs. límite de boxes, distancia al cajón y servicio pedido.',
        imageSrc: '/images/overlays/pit@2x.png',
        width: 497,
        height: 250,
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
        height: 172,
      },
      {
        id: 'fuel',
        name: 'Fuel',
        description:
          'Aprende consumo por auto y pista ignorando vueltas con amarilla o boxes.',
        imageSrc: '/images/overlays/fuel@2x.png',
        width: 577,
        height: 304,
      },
      {
        id: 'stint-analyzer',
        name: 'Stint Analyzer',
        description:
          'Vuelta a vuelta del stint con promedio, mejor registro e invalidadas.',
        imageSrc: '/images/overlays/stint-analyzer@2x.png',
        width: 410,
        height: 510,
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
        height: 168,
      },
      {
        id: 'flags',
        name: 'Flags',
        description:
          'Banderas de pista en tiempo real con indicador de sector afectado.',
        imageSrc: '/images/overlays/flags@2x.png',
        width: 265,
        height: 180,
      },
      {
        id: 'weather',
        name: 'Weather',
        description:
          'Temperatura de pista y aire con tendencia, goma acumulada y viento.',
        imageSrc: '/images/overlays/weather@2x.png',
        width: 385,
        height: 409,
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
          'Mensajes, suscripciones y menciones de tu canal en formato compacto o ancho.',
        imageSrc: '/images/overlays/chat@2x.png',
        width: 800,
        height: 840,
        variants: [
          {
            id: 'chat',
            label: 'Compacto',
            imageSrc: '/images/overlays/chat@2x.png',
            width: 800,
            height: 840,
          },
          {
            id: 'chat-wide',
            label: 'Ancho',
            imageSrc: '/images/overlays/chat-wide@2x.png',
            width: 1050,
            height: 650,
          },
        ],
      },
      {
        id: 'music',
        name: 'Music',
        description:
          'Canción y progreso actual en Windows con 3 formatos: cápsula, barra o portada.',
        imageSrc: '/images/overlays/music@2x.png',
        width: 800,
        height: 180,
        variants: [
          {
            id: 'music',
            label: 'Cápsula',
            imageSrc: '/images/overlays/music@2x.png',
            width: 800,
            height: 180,
          },
          {
            id: 'music-strip',
            label: 'Barra',
            imageSrc: '/images/overlays/music-strip@2x.png',
            width: 750,
            height: 75,
          },
          {
            id: 'music-cover',
            label: 'Portada',
            imageSrc: '/images/overlays/music-cover@2x.png',
            width: 450,
            height: 620,
          },
        ],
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
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({
    'twitch-chat': 'chat',
    music: 'music',
  })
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
                          : { duration: 0.2, ease: EASE_OUT }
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
              {currentCategory.items.map((item) => {
                const activeVariantId = selectedVariants[item.id]
                const activeVariant = item.variants?.find(
                  (v) => v.id === activeVariantId,
                )
                const displaySrc = activeVariant ? activeVariant.imageSrc : item.imageSrc
                const displayWidth = activeVariant ? activeVariant.width : item.width
                const displayHeight = activeVariant ? activeVariant.height : item.height

                return (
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

                      <img
                        key={displaySrc}
                        src={displaySrc}
                        alt={`Overlay ${item.name} de Halfsec`}
                        width={displayWidth}
                        height={displayHeight}
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)] select-none"
                      />
                    </div>

                    {/* Overlay Title + Optional Format Switcher + 1-line Value Description */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                            {item.name}
                          </h3>

                          {item.variants && (
                            <div
                              role="group"
                              aria-label={`Formato de ${item.name}`}
                              className="inline-flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-[#151516] p-0.5"
                            >
                              {item.variants.map((variant) => {
                                const isVariantSelected =
                                  (activeVariant?.id ?? item.variants?.[0]?.id) ===
                                  variant.id
                                return (
                                  <button
                                    key={variant.id}
                                    type="button"
                                    onClick={() =>
                                      setSelectedVariants((prev) => ({
                                        ...prev,
                                        [item.id]: variant.id,
                                      }))
                                    }
                                    aria-pressed={isVariantSelected}
                                    className={`rounded-[4px] px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                      isVariantSelected
                                        ? 'bg-[#268bfc] text-white'
                                        : 'text-[#9a9ab0] hover:text-white'
                                    }`}
                                  >
                                    {variant.label}
                                  </button>
                                )
                              })}
                            </div>
                          )}
                        </div>

                        <p className="mt-1.5 text-[14px] leading-[1.55] text-[#9a9ab0]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
