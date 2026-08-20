import type { IconKey } from '../../data/types'

interface IconProps {
  name: IconKey
  className?: string
}

/**
 * Small hand-drawn-style line icon set. Everything shares stroke width and
 * rounded joins so mixing icons across cards stays visually consistent.
 */
export default function Icon({ name, className = 'w-8 h-8' }: IconProps) {
  const common = {
    className,
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
  } as const

  switch (name) {
    case 'blocks':
      return (
        <svg {...common}>
          <rect x="6" y="10" width="14" height="14" rx="3" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <rect x="24" y="10" width="14" height="14" rx="3" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
          <rect x="15" y="26" width="14" height="14" rx="3" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
          <text x="13" y="20" fontSize="10" fontWeight="700" fill="#263238">A</text>
          <text x="31" y="20" fontSize="10" fontWeight="700" fill="#263238">B</text>
          <text x="22" y="36" fontSize="10" fontWeight="700" fill="#263238">C</text>
        </svg>
      )
    case 'toy':
      return (
        <svg {...common}>
          <circle cx="24" cy="16" r="9" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <circle cx="19" cy="14" r="1.6" fill="#263238" />
          <circle cx="29" cy="14" r="1.6" fill="#263238" />
          <path d="M19 19c1.5 1.6 8.5 1.6 10 0" stroke="#263238" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 32c3-6 17-6 20 0" stroke="#263238" strokeWidth="2" strokeLinecap="round" fill="#8ED8F8" />
          <path d="M10 40c2-3 6-3 8 0M30 40c2-3 6-3 8 0" stroke="#263238" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'hangul':
      return (
        <svg {...common}>
          <rect x="7" y="8" width="34" height="30" rx="4" fill="#FFF9E9" stroke="#263238" strokeWidth="2" />
          <text x="15" y="31" fontSize="20" fontWeight="700" fill="#FF9F87">가</text>
          <path d="M10 8v30" stroke="#FFD84D" strokeWidth="3" />
        </svg>
      )
    case 'palette':
      return (
        <svg {...common}>
          <path
            d="M24 8c-9.9 0-16 7-16 15 0 6 4 9 8 9 2 0 2.5-1.5 1.5-3-1-1.5 0-3 2-3h6.5C33 26 39 22 39 15c0-4-6-7-15-7Z"
            fill="#FFF3C4"
            stroke="#263238"
            strokeWidth="2"
          />
          <circle cx="18" cy="17" r="2.2" fill="#FF9F87" />
          <circle cx="25" cy="13" r="2.2" fill="#8ED8F8" />
          <circle cx="32" cy="17" r="2.2" fill="#8DE3C4" />
          <circle cx="22" cy="22" r="2.2" fill="#FFD84D" />
        </svg>
      )
    case 'music':
      return (
        <svg {...common}>
          <circle cx="14" cy="34" r="5" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
          <circle cx="32" cy="30" r="5" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <path d="M19 34V12l18-4v22" stroke="#263238" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'ball':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
          <path
            d="M24 8c4 4 6 10 6 16s-2 12-6 16M24 8c-4 4-6 10-6 16s2 12 6 16M8 24h32M11 15c4 2 8 3 13 3s9-1 13-3M11 33c4-2 8-3 13-3s9 1 13 3"
            stroke="#263238"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>
      )
    case 'checklist':
      return (
        <svg {...common}>
          <rect x="10" y="6" width="28" height="36" rx="4" fill="#FFF9E9" stroke="#263238" strokeWidth="2" />
          <rect x="17" y="3" width="14" height="7" rx="2" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <path d="M16 18l3 3 6-6" stroke="#8DE3C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 28l3 3 6-6" stroke="#8DE3C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 19h6M29 29h6" stroke="#263238" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'globe':
      return (
        <svg {...common}>
          <circle cx="19" cy="20" r="13" fill="#DDF4FF" stroke="#263238" strokeWidth="2" />
          <path d="M19 7c-4 4-4 22 0 26M19 7c4 4 4 22 0 26M6 20h26" stroke="#263238" strokeWidth="1.6" fill="none" />
          <rect x="26" y="24" width="16" height="14" rx="2" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <path d="M29 30h10M29 34h7" stroke="#263238" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'cloud':
      return (
        <svg {...common}>
          <path
            d="M13 32a8 8 0 1 1 2-15.8A10 10 0 0 1 34 20a7 7 0 0 1-1 12H13Z"
            fill="#FFFFFF"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'star':
      return (
        <svg {...common}>
          <path
            d="M24 6l4.9 10.6L40 18l-8 8.2L34 38l-10-5.8L14 38l2-11.8L8 18l11.1-1.4L24 6Z"
            fill="#FFD84D"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'rainbow':
      return (
        <svg {...common}>
          <path d="M6 34a18 18 0 0 1 36 0" stroke="#FF9F87" strokeWidth="3" fill="none" />
          <path d="M12 34a12 12 0 0 1 24 0" stroke="#FFD84D" strokeWidth="3" fill="none" />
          <path d="M18 34a6 6 0 0 1 12 0" stroke="#8ED8F8" strokeWidth="3" fill="none" />
        </svg>
      )
    case 'pencil':
      return (
        <svg {...common}>
          <path d="M10 38l3-10 19-19 7 7-19 19-10 3Z" fill="#FFD84D" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 12l7 7" stroke="#263238" strokeWidth="2" />
        </svg>
      )
    case 'book':
      return (
        <svg {...common}>
          <path d="M24 12c-4-3-11-4-16-2v24c5-2 12-1 16 2V12Z" fill="#8ED8F8" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 12c4-3 11-4 16-2v24c-5-2-12-1-16 2V12Z" fill="#FFD84D" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    case 'note':
      return (
        <svg {...common}>
          <circle cx="16" cy="34" r="5" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
          <path d="M21 34V10l16 4" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'balloon':
      return (
        <svg {...common}>
          <ellipse cx="24" cy="18" rx="11" ry="13" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
          <path d="M24 31v11" stroke="#263238" strokeWidth="1.6" strokeDasharray="2 3" />
          <path d="M21 31h6l-3 5-3-5Z" fill="#263238" />
        </svg>
      )
    case 'house':
      return (
        <svg {...common}>
          <path d="M8 22 24 8l16 14" stroke="#263238" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M12 20v18h24V20" fill="#FFF3C4" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
          <rect x="20" y="27" width="8" height="11" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
        </svg>
      )
    case 'map':
      return (
        <svg {...common}>
          <path d="M8 12l11-4 10 4 11-4v28l-11 4-10-4-11 4Z" fill="#FFF9E9" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 8v28M29 12v28" stroke="#263238" strokeWidth="1.4" strokeDasharray="2 3" />
          <circle cx="24" cy="22" r="3" fill="#FF9F87" stroke="#263238" strokeWidth="1.6" />
        </svg>
      )
    case 'chat':
      return (
        <svg {...common}>
          <path
            d="M8 12h32v18H20l-7 6v-6H8Z"
            fill="#FFD84D"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="21" r="1.8" fill="#263238" />
          <circle cx="24" cy="21" r="1.8" fill="#263238" />
          <circle cx="31" cy="21" r="1.8" fill="#263238" />
        </svg>
      )
    case 'chick':
      return (
        <svg {...common}>
          <path d="M18 37c1-2 3-2 4 0M26 37c1-2 3-2 4 0" stroke="#263238" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="24" cy="26" rx="13" ry="11" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <circle cx="24" cy="15" r="9" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <path d="M24 6c1.5 0 2.5 1.4 2 3-1-.4-2-.4-2 0-1-.4-2-.4-2 0-.5-1.6.5-3 2-3Z" fill="#FF9F87" stroke="#263238" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="10" cy="27" rx="4" ry="6" fill="#F0C22E" stroke="#263238" strokeWidth="1.6" transform="rotate(-20 10 27)" />
          <ellipse cx="38" cy="27" rx="4" ry="6" fill="#F0C22E" stroke="#263238" strokeWidth="1.6" transform="rotate(20 38 27)" />
          <circle cx="20" cy="14" r="1.7" fill="#263238" />
          <circle cx="28" cy="14" r="1.7" fill="#263238" />
          <circle cx="17" cy="18" r="2" fill="#FF9F87" opacity="0.7" />
          <circle cx="31" cy="18" r="2" fill="#FF9F87" opacity="0.7" />
          <path d="M22 18l2 1.8 2-1.8" fill="#FF9F87" stroke="#263238" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'flag':
      return (
        <svg {...common}>
          <path d="M8 10v28" stroke="#263238" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 10 22 17 8 24Z" fill="#FF9F87" stroke="#263238" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="11" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <g stroke="#263238" strokeWidth="2.2" strokeLinecap="round">
            <path d="M24 4v6M24 38v6M4 24h6M38 24h6" />
            <path d="M9.5 9.5l4.2 4.2M34.3 34.3l4.2 4.2M9.5 38.5l4.2-4.2M34.3 13.7l4.2-4.2" />
          </g>
        </svg>
      )
    case 'backpack':
      return (
        <svg {...common}>
          <rect x="12" y="16" width="24" height="24" rx="8" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
          <path d="M18 16v-2a6 6 0 0 1 12 0v2" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="20" y="24" width="8" height="7" rx="2" fill="#FFD84D" stroke="#263238" strokeWidth="1.6" />
          <path d="M17 20v14M31 20v14" stroke="#263238" strokeWidth="1.4" opacity="0.5" />
        </svg>
      )
    case 'bus':
      return (
        <svg {...common}>
          <rect x="6" y="14" width="34" height="18" rx="5" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
          <rect x="10" y="18" width="8" height="7" rx="1.5" fill="#FFF9E9" stroke="#263238" strokeWidth="1.4" />
          <rect x="21" y="18" width="8" height="7" rx="1.5" fill="#FFF9E9" stroke="#263238" strokeWidth="1.4" />
          <rect x="32" y="18" width="5" height="7" rx="1.5" fill="#FFF9E9" stroke="#263238" strokeWidth="1.4" />
          <circle cx="15" cy="35" r="4" fill="#263238" />
          <circle cx="15" cy="35" r="1.6" fill="#FFF9E9" />
          <circle cx="31" cy="35" r="4" fill="#263238" />
          <circle cx="31" cy="35" r="1.6" fill="#FFF9E9" />
          <rect x="6" y="26" width="34" height="4" fill="#FFD84D" opacity="0.8" />
        </svg>
      )
    case 'apple':
      return (
        <svg {...common}>
          <path d="M23 16c-1-3 1-6 4-7 1 3-1 6-4 7Z" fill="#8DE3C4" stroke="#263238" strokeWidth="1.6" strokeLinejoin="round" />
          <path
            d="M24 18c8 0 12 6 12 13s-6 12-12 12-12-5-12-12 4-13 12-13Z"
            fill="#FF9F87"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M20 26c1.5-2 5-2 6 0" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    case 'rocket':
      return (
        <svg {...common}>
          <path
            d="M24 6c6 4 8 12 8 19-2 2-5 3-8 3s-6-1-8-3c0-7 2-15 8-19Z"
            fill="#FF9F87"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="18" r="4" fill="#8ED8F8" stroke="#263238" strokeWidth="1.6" />
          <path d="M16 24c-4 1-5 5-5 9 4 0 8-1 9-5" fill="#FFD84D" stroke="#263238" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 24c4 1 5 5 5 9-4 0-8-1-9-5" fill="#FFD84D" stroke="#263238" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M21 28c-1 4 0 8 3 11 3-3 4-7 3-11" fill="#FF9F87" stroke="#263238" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'teddy':
      return (
        <svg {...common}>
          <circle cx="15" cy="12" r="5" fill="#F0C22E" stroke="#263238" strokeWidth="1.8" />
          <circle cx="33" cy="12" r="5" fill="#F0C22E" stroke="#263238" strokeWidth="1.8" />
          <circle cx="24" cy="20" r="14" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <ellipse cx="24" cy="23" rx="6" ry="5" fill="#FFF3C4" stroke="#263238" strokeWidth="1.4" />
          <circle cx="18" cy="17" r="1.8" fill="#263238" />
          <circle cx="30" cy="17" r="1.8" fill="#263238" />
          <circle cx="24" cy="22" r="1.6" fill="#263238" />
          <ellipse cx="24" cy="40" rx="15" ry="11" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
          <circle cx="14" cy="38" r="5" fill="#FFD84D" stroke="#263238" strokeWidth="1.8" />
          <circle cx="34" cy="38" r="5" fill="#FFD84D" stroke="#263238" strokeWidth="1.8" />
        </svg>
      )
    case 'puzzle':
      return (
        <svg {...common}>
          <path
            d="M10 10h11a3 3 0 1 1 0 6h-3v6h6v-3a3 3 0 1 1 6 0v3h6v11h-6a3 3 0 1 1-6 0v-3h-6v3a3 3 0 1 1-6 0v-3H8V22h3a3 3 0 1 0 0-6h-1Z"
            fill="#8ED8F8"
            stroke="#263238"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )
    default:
      return null
  }
}
