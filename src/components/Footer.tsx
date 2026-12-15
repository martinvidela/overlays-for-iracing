import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'
import { useLanguage } from '../i18n'
import { HalfsecLogo } from './HalfsecLogo'

export function Footer() {
  const { t } = useLanguage()

  const footerLinks = [
    { label: t.nav.links.overlays, href: '#overlays' },
    { label: t.nav.links.hub, href: '#hub' },
    { label: t.nav.links.obs, href: '#obs' },
    { label: t.nav.links.performance, href: '#rendimiento' },
  ] as const

  return (
    <footer className="border-t border-white/[0.06] bg-[#151516] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand Mark (chicane-h.svg beside Halfsec) */}
          <a
            href="#"
            aria-label={t.footer.backToTopAria}
            className="inline-flex w-fit items-center rounded-md transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268bfc]"
          >
            <HalfsecLogo variant="mark" />
          </a>

          {/* Navigation + GitHub */}
          <nav
            aria-label={t.footer.navAria}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#9a9ab0]"
          >
            {footerLinks.map((link) => (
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
            {t.footer.legalNotice}
          </p>
        </div>
      </div>
    </footer>
  )
}
