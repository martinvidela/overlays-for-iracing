import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Eye,
  History,
  LayoutDashboard,
  Magnet,
  Moon,
  Move,
  Search,
  SlidersHorizontal,
  Sun,
} from 'lucide-react'
import { useLanguage } from '../i18n'

type HubTabId = 'home' | 'preview' | 'standings' | 'search' | 'sessions'
type HubTheme = 'dark' | 'light'
type EditLayoutShot = 'overview' | 'drag'

interface HubTabConfig {
  id: HubTabId
  label: string
  shortDescription: string
  badge?: string
  darkSrc: string
  lightSrc?: string
  darkDimensions: { width: number; height: number }
  lightDimensions?: { width: number; height: number }
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

function TabIcon({ id, active }: { id: HubTabId; active: boolean }) {
  const iconClass = `h-4 w-4 shrink-0 transition-colors ${
    active ? 'text-[#4aa3ff]' : 'text-[#9a9ab0]'
  }`

  switch (id) {
    case 'home':
      return <LayoutDashboard className={iconClass} />
    case 'preview':
      return <Eye className={iconClass} />
    case 'standings':
      return <SlidersHorizontal className={iconClass} />
    case 'search':
      return <Search className={iconClass} />
    case 'sessions':
      return <History className={iconClass} />
  }
}

export function HubShowcaseSection() {
  const [activeTabId, setActiveTabId] = useState<HubTabId>('home')
  const [hubTheme, setHubTheme] = useState<HubTheme>('dark')
  const [layoutShot, setLayoutShot] = useState<EditLayoutShot>('drag')
  const shouldReduceMotion = useReducedMotion()
  const { t } = useLanguage()

  const hubTabs: readonly HubTabConfig[] = [
    {
      id: 'home',
      label: t.hub.tabs.home.label,
      shortDescription: t.hub.tabs.home.description,
      darkSrc: '/images/hub/home-dark.png',
      lightSrc: '/images/hub/home-light.png',
      darkDimensions: { width: 1800, height: 1127 },
      lightDimensions: { width: 1800, height: 1127 },
    },
    {
      id: 'preview',
      label: t.hub.tabs.preview.label,
      shortDescription: t.hub.tabs.preview.description,
      darkSrc: '/images/hub/preview-dark.png',
      lightSrc: '/images/hub/preview-light.png',
      darkDimensions: { width: 1800, height: 1127 },
      lightDimensions: { width: 1552, height: 953 },
    },
    {
      id: 'standings',
      label: t.hub.tabs.standings.label,
      shortDescription: t.hub.tabs.standings.description,
      darkSrc: '/images/hub/standings-dark.png',
      lightSrc: '/images/hub/standings-light.png',
      darkDimensions: { width: 1800, height: 1127 },
      lightDimensions: { width: 1800, height: 1127 },
    },
    {
      id: 'search',
      label: t.hub.tabs.search.label,
      badge: 'Ctrl + K',
      shortDescription: t.hub.tabs.search.description,
      darkSrc: '/images/hub/search-dark.png',
      darkDimensions: { width: 1800, height: 1127 },
    },
    {
      id: 'sessions',
      label: t.hub.tabs.sessions.label,
      shortDescription: t.hub.tabs.sessions.description,
      darkSrc: '/images/hub/sessions-dark.png',
      darkDimensions: { width: 1800, height: 1127 },
    },
  ]

  const visualStyles = [
    {
      name: 'Classic',
      tone: 'bg-[#0d0d0e] border-white/20 text-white',
      note: t.hub.editLayout.styles.classic,
    },
    {
      name: 'Graphite',
      tone: 'bg-[#232428] border-white/25 text-white',
      note: t.hub.editLayout.styles.graphite,
    },
    {
      name: 'Paper',
      tone: 'bg-[#f2f2f5] border-black/15 text-[#151516]',
      note: t.hub.editLayout.styles.paper,
    },
  ] as const

  const activeTab = hubTabs.find((tab) => tab.id === activeTabId) ?? hubTabs[0]
  const supportsLightMode = Boolean(activeTab.lightSrc)
  const effectiveTheme: HubTheme =
    supportsLightMode && hubTheme === 'light' ? 'light' : 'dark'

  const activeImageSrc =
    effectiveTheme === 'light' && activeTab.lightSrc
      ? activeTab.lightSrc
      : activeTab.darkSrc

  const activeDimensions =
    effectiveTheme === 'light' && activeTab.lightDimensions
      ? activeTab.lightDimensions
      : activeTab.darkDimensions

  return (
    <section
      id="hub"
      aria-labelledby="hub-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-[#101216] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle technical dot pattern */}
      <div
        aria-hidden="true"
        className="tech-dots-pattern pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
            {t.hub.eyebrow}
          </p>
          <h2
            id="hub-heading"
            className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-[36px]"
          >
            {t.hub.heading}
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#9a9ab0] sm:text-[16px]">
            {t.hub.subtitle}
          </p>
        </div>

        {/* Interactive Hub Viewer: Lateral Tabs + Live Window Preview */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[330px_1fr] lg:items-start">
          {/* Lateral Navigation Tabs */}
          <div
            role="tablist"
            aria-label={t.hub.tabsAria}
            className="flex flex-col gap-2"
          >
            {hubTabs.map((tab) => {
              const isSelected = tab.id === activeTab.id
              return (
                <button
                  key={tab.id}
                  id={`hub-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`hub-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`group relative rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc] ${
                    isSelected
                      ? 'border-white/[0.16] bg-[#1e1e1f] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]'
                      : 'border-white/[0.06] bg-[#1e1e1f]/40 hover:border-white/[0.12] hover:bg-[#1e1e1f]/75'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-3 left-0 w-[2px] rounded-r bg-[#268bfc]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2.5">
                      <TabIcon id={tab.id} active={isSelected} />
                      <span
                        className={`text-[14.5px] font-semibold tracking-[-0.01em] transition-colors ${
                          isSelected
                            ? 'text-white'
                            : 'text-white/80 group-hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </span>
                    </span>

                    {tab.badge ? (
                      <kbd className="rounded border border-white/[0.1] bg-[#151516] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#9a9ab0]">
                        {tab.badge}
                      </kbd>
                    ) : tab.lightSrc ? (
                      <span className="text-[11px] font-medium text-[#9a9ab0]/75">
                        {t.hub.darkLightHint}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 pl-6.5 text-[13px] leading-[1.5] text-[#9a9ab0]">
                    {tab.shortDescription}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Hub Screenshot Frame with Real Dark/Light Toggle + Ambient Glow #2 */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[#268bfc]/[0.09] blur-3xl"
            />

            <div
              id={`hub-panel-${activeTab.id}`}
              role="tabpanel"
              aria-labelledby={`hub-tab-${activeTab.id}`}
              className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
              />

              {/* Precision Window Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#18181a] px-4 py-2.5">
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="font-mono text-[#9a9ab0]">
                    {t.hub.toolbarRoot}
                  </span>
                  <span className="text-white/25">/</span>
                  <span className="font-medium text-white">{activeTab.label}</span>
                </div>

                {/* Dark / Light Theme Switcher */}
                {supportsLightMode ? (
                  <div
                    role="group"
                    aria-label={t.hub.themeSwitchAria}
                    className="inline-flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-[#151516] p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setHubTheme('dark')}
                      aria-pressed={effectiveTheme === 'dark'}
                      className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[12px] font-medium transition-colors ${
                        effectiveTheme === 'dark'
                          ? 'bg-[#268bfc] text-white'
                          : 'text-[#9a9ab0] hover:text-white'
                      }`}
                    >
                      <Moon className="h-3 w-3" />
                      {t.hub.darkLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHubTheme('light')}
                      aria-pressed={effectiveTheme === 'light'}
                      className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[12px] font-medium transition-colors ${
                        effectiveTheme === 'light'
                          ? 'bg-[#268bfc] text-white'
                          : 'text-[#9a9ab0] hover:text-white'
                      }`}
                    >
                      <Sun className="h-3 w-3" />
                      {t.hub.lightLabel}
                    </button>
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#151516] px-2.5 py-1 text-[11.5px] font-medium text-[#9a9ab0]">
                    <Moon className="h-3 w-3 text-[#4aa3ff]" />
                    {t.hub.darkOnlyBadge}
                  </span>
                )}
              </div>

              {/* Fixed-Ratio Viewport prevents any layout jump between Dark & Light */}
              <div
                className={`relative aspect-[1800/1127] w-full overflow-hidden transition-colors duration-200 ${
                  effectiveTheme === 'light' ? 'bg-[#e7e8ec]' : 'bg-[#0d0d0e]'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeTab.id}-${effectiveTheme}`}
                    src={activeImageSrc}
                    alt={`${t.hub.screenshotAltPrefix} ${activeTab.label} (${
                      effectiveTheme === 'light' ? t.hub.modeLight : t.hub.modeDark
                    })`}
                    width={activeDimensions.width}
                    height={activeDimensions.height}
                    loading="lazy"
                    decoding="async"
                    initial={shouldReduceMotion ? false : { opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.25 }}
                    transition={{ duration: 0.16, ease: EASE_OUT }}
                    className="h-full w-full object-contain select-none"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Edit Layout Block */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e1f]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#268bfc]/25 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy & 3 Visual Styles */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
                  <Move className="h-3.5 w-3.5" />
                  {t.hub.editLayout.eyebrow}
                </span>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                  {t.hub.editLayout.heading}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#9a9ab0]">
                  {t.hub.editLayout.bodyPart1}
                  <span className="font-medium text-white">
                    {t.hub.editLayout.bodyHighlight}
                  </span>
                  {t.hub.editLayout.bodyPart2}
                  <kbd className="rounded border border-white/[0.1] bg-[#151516] px-1.5 py-0.5 font-mono text-[11px] text-white/90">
                    Shift
                  </kbd>
                  {t.hub.editLayout.bodyPart3}
                </p>

                <ul className="m-0 mt-5 space-y-2.5 p-0 text-[13.5px] text-[#9a9ab0]">
                  <li className="flex items-center gap-2.5">
                    <Magnet className="h-4 w-4 shrink-0 text-[#4aa3ff]" />
                    <span>{t.hub.editLayout.bulletSnap}</span>
                  </li>
                </ul>
              </div>

              {/* 3 Visual Styles: Classic, Graphite, Paper + Solid / Acrylic */}
              <div className="mt-7 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[12px] font-medium tracking-[0.04em] text-[#9a9ab0] uppercase">
                    {t.hub.editLayout.stylesHeading}
                  </p>
                  <span className="font-mono text-[11px] text-[#9a9ab0]">
                    {t.hub.editLayout.stylesTag}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {visualStyles.map((style) => (
                    <div
                      key={style.name}
                      className="rounded-lg border border-white/[0.08] bg-[#151516] p-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 rounded-[3px] border ${style.tone}`}
                        />
                        <span className="text-[13px] font-semibold text-white">
                          {style.name}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#9a9ab0]">
                        {style.note}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[12.5px] leading-[1.55] text-[#9a9ab0]">
                  {t.hub.editLayout.stylesNotePart1}
                  <span className="font-medium text-white">
                    {t.hub.editLayout.stylesNoteHighlight}
                  </span>
                  {t.hub.editLayout.stylesNotePart2}
                </p>
              </div>
            </div>

            {/* Right Interactive Edit Layout Screenshots */}
            <div className="flex flex-col border-t border-white/[0.08] bg-[#151516] lg:col-span-7 lg:border-t-0 lg:border-l">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#18181a] px-4 py-2.5">
                <span className="font-mono text-[12px] text-[#9a9ab0]">
                  {layoutShot === 'drag'
                    ? t.hub.editLayout.statusDrag
                    : t.hub.editLayout.statusOverview}
                </span>

                <div
                  role="group"
                  aria-label={t.hub.editLayout.shotsAria}
                  className="inline-flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-[#151516] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setLayoutShot('drag')}
                    aria-pressed={layoutShot === 'drag'}
                    className={`rounded-[4px] px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                      layoutShot === 'drag'
                        ? 'bg-[#268bfc] text-white'
                        : 'text-[#9a9ab0] hover:text-white'
                    }`}
                  >
                    {t.hub.editLayout.shotDragBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutShot('overview')}
                    aria-pressed={layoutShot === 'overview'}
                    className={`rounded-[4px] px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                      layoutShot === 'overview'
                        ? 'bg-[#268bfc] text-white'
                        : 'text-[#9a9ab0] hover:text-white'
                    }`}
                  >
                    {t.hub.editLayout.shotOverviewBtn}
                  </button>
                </div>
              </div>

              <div className="relative flex flex-1 items-center justify-center bg-[#0d0d0e] p-3 sm:p-4">
                <img
                  src={
                    layoutShot === 'drag'
                      ? '/images/in-game/edit-layout-drag.png'
                      : '/images/in-game/edit-layout.png'
                  }
                  alt={
                    layoutShot === 'drag'
                      ? t.hub.editLayout.shotDragAlt
                      : t.hub.editLayout.shotOverviewAlt
                  }
                  width={1920}
                  height={1140}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-white/[0.08] object-contain select-none"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
