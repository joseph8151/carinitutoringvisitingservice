const shapes = [
  { color: '#d7694f', text: '#fff', d: 'M32 3A29 29 0 1 1 31.9 3Z' },
  { color: '#f2cd66', text: '#22303d', d: 'M9 6H55Q59 6 59 10V54Q59 58 55 58H9Q5 58 5 54V10Q5 6 9 6Z' },
  { color: '#5f8b74', text: '#fff', d: 'M35 5L62 53Q64 59 58 59H6Q0 59 2 53L29 5Q32 0 35 5Z' },
  { color: '#40618a', text: '#fff', d: 'M32 58C-8 32 4 6 19 7C27 7 31 13 32 17C33 13 37 7 45 7C60 6 72 32 32 58Z' },
  { color: '#ecbcaa', text: '#22303d', d: 'M32 2L41 21L62 24L47 39L51 60L32 50L13 60L17 39L2 24L23 21Z' },
]

/** Coloured-paper shapes used as step markers. */
export default function PaperShape({ index, label, className = '' }: { index: number; label?: string; className?: string }) {
  const shape = shapes[index % shapes.length]
  return (
    <svg viewBox="0 0 64 62" className={className} aria-hidden="true">
      <path d={shape.d} fill={shape.color} />
      {label && (
        <text x="32" y={index === 2 ? 49 : 41} textAnchor="middle" fontFamily="NanumSquareRound, sans-serif" fontWeight="800" fontSize="25" fill={shape.text}>
          {label}
        </text>
      )}
    </svg>
  )
}
