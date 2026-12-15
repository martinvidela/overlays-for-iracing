import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'
import { HalfsecLogo } from './HalfsecLogo'

const FOOTER_LINKS = [
  { label: 'Overlays', href: '#overlays' },
  { label: 'Rendimiento', href: '#rendimiento' },
  { label: 'El Hub', href: '#hub' },
  { label: 'OBS', href: '#obs' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#151516] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand Mark (chicane-h.svg beside Halfsec) */}
          <a
            href="#"
            aria-label="Halfsec — Volver arriba"
            className="inline-flex w-fit items-center rounded-md transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268bfc]"
          >
            <HalfsecLogo variant="mark" />
          </a>

          {/* Navigation + GitHub */}
          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#9a9ab0]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </div>

        {/* Discreet Legal Notice */}
        <div className="mt-8 border-t border-white/[0.06] pt-6">
          <p className="max-w-3xl text-[12px] leading-relaxed text-[#9a9ab0]/80">
            Los pilotos, tiempos, sesiones, mensajes del chat y canciones mostrados en
            las capturas son datos de ejemplo. Halfsec es un proyecto independiente y
            no está afiliado oficialmente a iRacing.com Motorsport Simulations.
          </p>
        </div>
      </div>
    </footer>
  )
}
