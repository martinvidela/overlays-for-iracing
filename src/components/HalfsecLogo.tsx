interface HalfsecLogoProps {
  className?: string
}

export function HalfsecLogo({ className = 'text-[21px]' }: HalfsecLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline leading-none text-white select-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="mr-[0.045em] inline-block h-[0.74em] w-[0.5em] shrink-0 bg-current"
        style={{
          maskImage: "url('/images/logo/chicane-h.svg')",
          WebkitMaskImage: "url('/images/logo/chicane-h.svg')",
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'bottom center',
          WebkitMaskPosition: 'bottom center',
        }}
      />
      <span className="font-display font-black tracking-[-0.04em]">alfsec</span>
    </span>
  )
}
