export type ShoeKind = 'baby' | 'velcro' | 'indoor' | 'sneaker' | 'loafer'

interface ShoeProps {
  kind: ShoeKind
  color: string
  sole?: string
  lining?: string
  trim?: string
}

const OUTLINE =
  'M31 0C49 0 59 14 59 35C59 51 53 59 53 74C53 91 45 101 32 101C19 101 12 91 12 75C12 59 3 51 3 33C3 12 14 0 31 0Z'
const OPENING = 'M32 47C43 47 47 55 46 71C45 86 41 94 32 94C23 94 20 86 19 72C18 56 21 47 32 47Z'

/** One right shoe seen from above, toe up, drawn in a 62 × 101 box. */
function Shoe({ kind, color, sole = '#fff', lining = '#3a3530', trim = '#fff' }: ShoeProps) {
  return (
    <g>
      <path d={OUTLINE} fill={sole} />
      <path d={OUTLINE} fill={color} transform="translate(3.1 4) scale(.9 .92)" />
      {kind === 'sneaker' && <path d="M8 27C9 12 18 5 31 5C44 5 53 13 54 28C41 19 21 19 8 27Z" fill={trim} />}
      <path d={OPENING} fill={lining} />
      <path d="M27 57C35 54 41 58 41 70C41 83 38 90 32 90C36 80 35 66 27 57Z" fill="#fff" opacity=".13" />
      {kind === 'sneaker' && (
        <>
          <path d="M23 26H40L42 56C36 60 28 60 22 56Z" fill={trim} />
          <path d="M20 31L43 34M20 38L43 41M20 45L43 48" stroke={sole} strokeWidth="3" strokeLinecap="round" />
          <path d="M20 31L43 34M20 38L43 41M20 45L43 48" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {kind === 'velcro' && (
        <>
          <path d="M6 32L56 27L57 38L8 43Z" fill={trim} />
          <path d="M9 47L54 43L52 53L12 56Z" fill={trim} />
        </>
      )}
      {kind === 'baby' && (
        <>
          {/* duck face on the toe */}
          <circle cx="20" cy="22" r="3.6" fill="#24221f" />
          <circle cx="43" cy="22" r="3.6" fill="#24221f" />
          <path d="M20 33C24 26 39 26 43 33C39 41 24 41 20 33Z" fill="#e8702a" />
          <path d="M22 33.5H41" stroke="#a84a12" strokeWidth="1.6" />
          <path d="M10 60L53 56L52 65L12 69Z" fill={trim} />
        </>
      )}
      {kind === 'indoor' && (
        <path d="M10 40C22 33 41 33 53 40L52 54C41 46 22 46 12 54Z" fill={trim} />
      )}
      {kind === 'loafer' && (
        <>
          <path d="M14 34C20 20 42 20 48 34" fill="none" stroke={trim} strokeWidth="2" />
          <path d="M8 36C21 31 42 31 55 36L53 49C41 44 22 44 11 49Z" fill={trim} />
          <path d="M25 38.5H38" stroke={lining} strokeWidth="3" />
        </>
      )}
    </g>
  )
}

interface PairProps extends ShoeProps {
  /** Resting angle of each shoe, in degrees — kids rarely leave them straight. */
  left?: number
  right?: number
  gap?: number
}

/** A pair with a flat cast shadow. Occupies roughly 132 × 108 units. */
export function Pair({ left = 0, right = 0, gap = 6, ...shoe }: PairProps) {
  const leftAt = `rotate(${left} 31 50) translate(62 0) scale(-1 1)`
  const rightAt = `translate(${62 + gap} 0) rotate(${right} 31 50)`
  return (
    <g>
      <g transform="translate(5 6)" opacity=".18">
        <path d={OUTLINE} transform={leftAt} />
        <path d={OUTLINE} transform={rightAt} />
      </g>
      <g transform={leftAt}>
        <Shoe {...shoe} />
      </g>
      <g transform={rightAt}>
        <Shoe {...shoe} />
      </g>
    </g>
  )
}
