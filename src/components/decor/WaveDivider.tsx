interface WaveDividerProps {
  /** Fill color — should match the section this divider sits at the edge of. */
  color: string
  className?: string
  /** Use at the bottom of a section instead of the top. */
  flip?: boolean
}

/**
 * A soft scalloped wave that sits flush against a section's top edge, so the
 * section's own background color appears to bulge up into the section above.
 */
export default function WaveDivider({ color, className = '', flip = false }: WaveDividerProps) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden leading-[0] ${className}`}>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className={`block h-6 w-full sm:h-9 ${flip ? '-scale-y-100' : ''}`}
      >
        <path
          fill={color}
          d="M0,30 C120,60 240,0 360,30 C480,60 600,0 720,30 C840,60 960,0 1080,30 C1200,60 1320,0 1440,30 L1440,60 L0,60 Z"
        />
      </svg>
    </div>
  )
}
