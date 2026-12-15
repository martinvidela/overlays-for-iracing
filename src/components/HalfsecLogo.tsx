interface HalfsecLogoProps {
  variant?: 'app' | 'mark'
  className?: string
}

export function HalfsecLogo({
  variant = 'app',
  className = '',
}: HalfsecLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 leading-none text-white select-none ${className}`}
    >
      {variant === 'app' ? (
        <img
          src="/images/logo/icon.svg"
          alt=""
          aria-hidden="true"
          width={28}
          height={28}
          className="h-7 w-7 shrink-0"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-block h-[18px] w-[12.5px] shrink-0 bg-current"
          style={{
            maskImage: "url('/images/logo/chicane-h.svg')",
            WebkitMaskImage: "url('/images/logo/chicane-h.svg')",
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
          }}
        />
      )}
      <span className="font-display text-[18px] font-extrabold tracking-[-0.025em] text-white">
        Halfsec
      </span>
    </span>
  )
}
