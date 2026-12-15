import { motion, useReducedMotion } from 'framer-motion'
import { HardDrive, KeyRound, ShieldCheck } from 'lucide-react'
import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function PrivacyArchitectureSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="privacy-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#101216] pt-16 pb-12 sm:pt-20 sm:pb-14"
    >
      <div
        aria-hidden="true"
        className="tech-dots-pattern pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#4aa3ff] uppercase">
              Privacidad y arquitectura
            </p>
            <h2
              id="privacy-heading"
              className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-[30px]"
            >
              Tu telemetría no sale de tu PC
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-3">
              {/* Column 1 */}
              <article className="flex flex-col justify-between bg-[#1e1e1f] p-6">
                <div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#151516] text-[#4aa3ff]">
                    <HardDrive className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                    100% local en pista
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#9a9ab0]">
                    Lee directo de la memoria de iRacing. Solo usa internet para el
                    chat de Twitch, actualizaciones y cuentas.
                  </p>
                </div>
              </article>

              {/* Column 2 */}
              <article className="flex flex-col justify-between bg-[#1e1e1f] p-6">
                <div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#151516] text-[#4aa3ff]">
                    <KeyRound className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                    Cuenta gratis y simple
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#9a9ab0]">
                    Cuenta gratuita mediante Supabase con email/contraseña o Google,
                    sin formularios largos ni costos ocultos.
                  </p>
                </div>
              </article>

              {/* Column 3 */}
              <article className="flex flex-col justify-between bg-[#1e1e1f] p-6">
                <div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#151516] text-[#4aa3ff]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                    Firmadas + rollback automático
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#9a9ab0]">
                    Actualizaciones con firma{' '}
                    <code className="rounded border border-white/[0.08] bg-[#151516] px-1.5 py-0.5 font-mono text-[12px] text-white/90">
                      ed25519
                    </code>{' '}
                    desde{' '}
                    <a
                      href={GITHUB_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[12.5px] text-white/90 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#4aa3ff] hover:decoration-[#4aa3ff]"
                    >
                      patricio-ar/overlays-for-iracing
                    </a>
                    : si una falla al arrancar, vuelve sola a la anterior.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
