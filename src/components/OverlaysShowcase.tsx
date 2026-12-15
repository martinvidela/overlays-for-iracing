import { useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n'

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
  const { t } = useLanguage()

  const categories: readonly OverlayCategory[] = [
    {
      id: 'pista',
      label: t.overlays.categories.pista,
      items: [
        {
          id: 'standings',
          name: t.overlays.items.standings.name,
          description: t.overlays.items.standings.description,
          imageSrc: '/images/overlays/standings@2x.png',
          width: 1262,
          height: 712,
        },
        {
          id: 'relative',
          name: t.overlays.items.relative.name,
          description: t.overlays.items.relative.description,
          imageSrc: '/images/overlays/relative@2x.png',
          width: 868,
          height: 437,
        },
        {
          id: 'radar',
          name: t.overlays.items.radar.name,
          description: t.overlays.items.radar.description,
          imageSrc: '/images/overlays/radar@2x.png',
          width: 977,
          height: 256,
        },
        {
          id: 'track-map',
          name: t.overlays.items.trackMap.name,
          description: t.overlays.items.trackMap.description,
          imageSrc: '/images/overlays/track-map@2x.png',
          width: 658,
          height: 274,
        },
      ],
    },
    {
      id: 'tu-auto',
      label: t.overlays.categories.tuAuto,
      items: [
        {
          id: 'pedals',
          name: t.overlays.items.pedals.name,
          description: t.overlays.items.pedals.description,
          imageSrc: '/images/overlays/pedals@2x.png',
          width: 364,
          height: 184,
        },
        {
          id: 'input-graph',
          name: t.overlays.items.inputGraph.name,
          description: t.overlays.items.inputGraph.description,
          imageSrc: '/images/overlays/input-graph@2x.png',
          width: 616,
          height: 184,
        },
        {
          id: 'car-bar',
          name: t.overlays.items.carBar.name,
          description: t.overlays.items.carBar.description,
          imageSrc: '/images/overlays/car-bar@2x.png',
          width: 723,
          height: 76,
        },
        {
          id: 'pit',
          name: t.overlays.items.pit.name,
          description: t.overlays.items.pit.description,
          imageSrc: '/images/overlays/pit@2x.png',
          width: 497,
          height: 250,
        },
      ],
    },
    {
      id: 'ritmo-nafta',
      label: t.overlays.categories.ritmoNafta,
      items: [
        {
          id: 'delta',
          name: t.overlays.items.delta.name,
          description: t.overlays.items.delta.description,
          imageSrc: '/images/overlays/delta@2x.png',
          width: 677,
          height: 172,
        },
        {
          id: 'fuel',
          name: t.overlays.items.fuel.name,
          description: t.overlays.items.fuel.description,
          imageSrc: '/images/overlays/fuel@2x.png',
          width: 577,
          height: 304,
        },
        {
          id: 'stint-analyzer',
          name: t.overlays.items.stintAnalyzer.name,
          description: t.overlays.items.stintAnalyzer.description,
          imageSrc: '/images/overlays/stint-analyzer@2x.png',
          width: 410,
          height: 510,
        },
      ],
    },
    {
      id: 'carrera',
      label: t.overlays.categories.carrera,
      items: [
        {
          id: 'session',
          name: t.overlays.items.session.name,
          description: t.overlays.items.session.description,
          imageSrc: '/images/overlays/session@2x.png',
          width: 417,
          height: 168,
        },
        {
          id: 'flags',
          name: t.overlays.items.flags.name,
          description: t.overlays.items.flags.description,
          imageSrc: '/images/overlays/flags@2x.png',
          width: 265,
          height: 180,
        },
        {
          id: 'weather',
          name: t.overlays.items.weather.name,
          description: t.overlays.items.weather.description,
          imageSrc: '/images/overlays/weather@2x.png',
          width: 385,
          height: 409,
        },
      ],
    },
    {
      id: 'stream',
      label: t.overlays.categories.stream,
      items: [
        {
          id: 'twitch-chat',
          name: t.overlays.items.twitchChat.name,
          description: t.overlays.items.twitchChat.description,
          imageSrc: '/images/overlays/chat@2x.png',
          width: 800,
          height: 840,
          variants: [
            {
              id: 'chat',
              label: t.overlays.items.twitchChat.variants.compact,
              imageSrc: '/images/overlays/chat@2x.png',
              width: 800,
              height: 840,
            },
            {
              id: 'chat-wide',
              label: t.overlays.items.twitchChat.variants.wide,
              imageSrc: '/images/overlays/chat-wide@2x.png',
              width: 1050,
              height: 650,
            },
          ],
        },
        {
          id: 'music',
          name: t.overlays.items.music.name,
          description: t.overlays.items.music.description,
          imageSrc: '/images/overlays/music@2x.png',
          width: 800,
          height: 180,
          variants: [
            {
              id: 'music',
              label: t.overlays.items.music.variants.pill,
              imageSrc: '/images/overlays/music@2x.png',
              width: 800,
              height: 180,
            },
            {
              id: 'music-strip',
              label: t.overlays.items.music.variants.strip,
              imageSrc: '/images/overlays/music-strip@2x.png',
              width: 750,
              height: 75,
            },
            {
              id: 'music-cover',
              label: t.overlays.items.music.variants.cover,
              imageSrc: '/images/overlays/music-cover@2x.png',
              width: 450,
              height: 620,
            },
          ],
        },
      ],
    },
  ]

  const currentCategory =
    categories.find((cat) => cat.id === activeCategory) ?? categories[0]

  const gridColsClass =
    currentCategory.items.length === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2'

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextCategory = categories[nextIndex]
      setActiveCategory(nextCategory.id)
      const nextButton = document.getElementById(`overlay-tab-${nextCategory.id}`)
      nextButton?.focus()
    }
  }

  return (
    <section
      id="overlays"
      aria-labelledby="overlays-heading"
      className="scroll-mt-20 bg-[#151516] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Segmented Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
              {t.overlays.eyebrow}
            </p>
            <h2
              id="overlays-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-[36px]"
            >
              {t.overlays.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0] sm:text-[16px]">
              {t.overlays.subtitle}
            </p>
          </div>

          {/* Technical Segmented Tabs */}
          <div
            role="tablist"
            aria-label={t.overlays.tabsAria}
            className="inline-flex max-w-full flex-wrap items-center gap-1 self-start rounded-md border border-white/[0.08] bg-[#1e1e1f] p-1 lg:self-end"
          >
            {categories.map((category, index) => {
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
                        alt={`${t.overlays.imageAltPrefix} ${item.name}`}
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
                              aria-label={`${t.overlays.formatGroupAria} ${item.name}`}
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
