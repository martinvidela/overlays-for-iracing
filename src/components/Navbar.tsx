import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import {
  LATEST_RELEASE_URL,
  WINDOWS_DOWNLOAD_URL,
} from '../hooks/useLatestRelease'

const NAVBAR_GITHUB_URL =
  'https://github.com/patricio-ar/overlays-for-iracing/releases/tag/v0.2.0'
import { useLanguage, type Language } from '../i18n'
import { HalfsecLogo } from './HalfsecLogo'

interface NavbarProps {
  version: string
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  )
}

function LanguageSwitcher({
  lang,
  setLang,
  ariaLabel,
}: {
  lang: Language
  setLang: (lang: Language) => void
  ariaLabel: string
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex h-8 items-center rounded-md border border-white/[0.08] bg-[#1e1e1f] p-0.5 font-mono text-[11px] font-medium"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`h-full rounded-[4px] px-2 transition-colors ${
          lang === 'en'
            ? 'bg-white/[0.11] text-white'
            : 'text-[#9a9ab0] hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('es')}
        aria-pressed={lang === 'es'}
        className={`h-full rounded-[4px] px-2 transition-colors ${
          lang === 'es'
            ? 'bg-white/[0.11] text-white'
            : 'text-[#9a9ab0] hover:text-white'
        }`}
      >
        ES
      </button>
    </div>
  )
}

export function Navbar({ version }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  const navLinks = [
    { label: t.nav.links.overlays, href: '#overlays' },
    { label: t.nav.links.hub, href: '#hub' },
    { label: t.nav.links.obs, href: '#obs' },
    { label: t.nav.links.performance, href: '#rendimiento' },
  ] as const

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#151516]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left: Brand + Dynamic Version Badge */}
        <div className="flex items-center gap-2.5 lg:justify-self-start">
          <a
            href="#"
            aria-label={t.nav.homeAria}
            className="flex items-center rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268bfc]"
          >
            <HalfsecLogo variant="app" />
          </a>

          <a
            href={LATEST_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={t.nav.versionTitle}
            className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#1e1e1f] px-2 py-0.5 text-[11px] font-medium whitespace-nowrap tabular-nums text-[#9a9ab0] transition-colors hover:border-white/[0.16] hover:text-white"
          >
            {version}
          </a>
        </div>

        {/* Center: Navigation Links */}
        <nav
          aria-label={t.nav.mainNavAria}
          className="hidden items-center gap-7 lg:flex lg:justify-self-center"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium whitespace-nowrap text-[#9a9ab0] transition-colors duration-150 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Switcher + GitHub + Primary Download CTA */}
        <div className="hidden items-center gap-2.5 lg:flex lg:justify-self-end">
          <LanguageSwitcher
            lang={lang}
            setLang={setLang}
            ariaLabel={t.nav.langSwitchAria}
          />

          <a
            href={NAVBAR_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.githubAria}
            className="inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-[13.5px] font-medium whitespace-nowrap text-[#9a9ab0] transition-colors duration-150 hover:bg-white/[0.04] hover:text-white"
          >
            <GitHubMark className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={WINDOWS_DOWNLOAD_URL}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#268bfc] px-3.5 text-[13.5px] font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(0,0,0,0.35)] transition-all duration-150 hover:bg-[#3895ff] active:bg-[#1e7ce8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268bfc]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.25]" />
            <span>{t.nav.downloadCta}</span>
          </a>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher
            lang={lang}
            setLang={setLang}
            ariaLabel={t.nav.langSwitchAria}
          />

          <a
            href={WINDOWS_DOWNLOAD_URL}
            className="hidden h-9 items-center gap-2 rounded-lg bg-[#268bfc] px-3.5 text-[13px] font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:bg-[#3895ff] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.25]" />
            <span>{t.nav.downloadCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1e1e1f] text-[#9a9ab0] transition-colors hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#151516]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#9a9ab0] transition-colors hover:bg-[#1e1e1f] hover:text-white"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/[0.08] pt-3">
                <a
                  href={NAVBAR_GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#1e1e1f] px-4 text-sm font-medium text-[#9a9ab0] transition-colors hover:text-white"
                >
                  <GitHubMark className="h-4 w-4" />
                  <span>{t.nav.githubRepoLabel}</span>
                </a>

                <a
                  href={WINDOWS_DOWNLOAD_URL}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#268bfc] px-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:bg-[#3895ff] sm:hidden"
                >
                  <Download className="h-4 w-4 stroke-[2.25]" />
                  <span>{t.nav.downloadCta}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
