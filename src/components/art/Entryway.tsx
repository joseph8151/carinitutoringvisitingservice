import { Pair } from './Shoes'

/** The front hall from above: the teacher's shoes, the child's, and a lesson bag on the step. */
export default function Entryway({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 760"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="현관에 나란히 놓인 선생님 신발과 오리 얼굴 아기 신발, 그리고 그림책이 든 수업 가방"
    >
      {/* wooden floor */}
      <rect width="800" height="330" fill="#d99a5b" />
      <path d="M0 82H800M0 164H800M0 246H800" stroke="#bd7f43" strokeWidth="3" />
      <path d="M210 0V82M560 82V164M120 164V246M640 164V246M330 246V330M700 0V82" stroke="#bd7f43" strokeWidth="3" />
      {/* step edge */}
      <rect y="318" width="800" height="34" fill="#a96a33" />
      <rect y="352" width="800" height="22" fill="#24221f" opacity=".16" />
      {/* tiles */}
      <rect y="352" width="800" height="408" fill="#e6e8e6" />
      <rect y="352" width="800" height="24" fill="#c3c7c5" />
      <path d="M0 488H800M0 624H800M96 352V760M232 352V760M368 352V760M504 352V760M640 352V760M776 352V760" stroke="#cdd1cf" strokeWidth="4" />

      {/* lesson bag */}
      <g transform="translate(452 26) rotate(7)">
        <path d="M12 72H262V272H12Z" fill="#000" opacity=".16" transform="translate(9 10)" />
        <g transform="rotate(-9 90 60)">
          <rect x="40" y="-6" width="104" height="140" fill="#cf3a22" />
          <rect x="40" y="-6" width="12" height="140" fill="#b23320" />
          <circle cx="98" cy="34" r="22" fill="#ffcf33" />
        </g>
        <g transform="rotate(6 200 60)">
          <rect x="146" y="14" width="88" height="120" fill="#2c7a55" />
          <path d="M160 32H220M160 44H204" stroke="#fff" strokeWidth="6" />
        </g>
        <path d="M70 78C70 -58 204 -58 204 78" fill="none" stroke="#1b3f88" strokeWidth="13" />
        <path d="M8 70H266L258 262C258 268 254 272 248 272H26C20 272 16 268 16 262Z" fill="#2f63bd" />
        <path d="M8 70H266L265 92H9Z" fill="#1b3f88" />
        <circle cx="137" cy="180" r="38" fill="#ffcf33" />
        <path d="M121 184C127 198 147 198 153 184" fill="none" stroke="#24221f" strokeWidth="5" strokeLinecap="round" />
        <circle cx="125" cy="171" r="4" fill="#24221f" />
        <circle cx="149" cy="171" r="4" fill="#24221f" />
      </g>

      {/* crayons that rolled out */}
      <g transform="translate(318 246) rotate(-24)">
        <path d="M0 0H70L88 9L70 18H0Z" fill="#000" opacity=".15" transform="translate(4 6)" />
        <path d="M0 0H70L88 9L70 18H0Z" fill="#cf3a22" />
        <rect x="14" width="42" height="18" fill="#f3b7a6" />
      </g>
      <g transform="translate(300 74) rotate(38)">
        <path d="M0 0H70L88 9L70 18H0Z" fill="#000" opacity=".15" transform="translate(4 6)" />
        <path d="M0 0H70L88 9L70 18H0Z" fill="#2c7a55" />
        <rect x="14" width="42" height="18" fill="#b9dcc9" />
      </g>

      {/* letter blocks */}
      <g textAnchor="middle" fontFamily="Jua, sans-serif" fontSize="58">
        <g transform="translate(66 120) rotate(-14)">
          <rect width="92" height="92" rx="9" opacity=".16" transform="translate(7 9)" />
          <rect width="92" height="92" rx="9" fill="#2f63bd" />
          <rect x="10" y="10" width="72" height="72" rx="5" fill="#fff" />
          <text x="46" y="67" fill="#2f63bd">A</text>
        </g>
        <g transform="translate(158 214) rotate(11)">
          <rect width="92" height="92" rx="9" opacity=".16" transform="translate(7 9)" />
          <rect width="92" height="92" rx="9" fill="#cf3a22" />
          <rect x="10" y="10" width="72" height="72" rx="5" fill="#fff" />
          <text x="46" y="67" fill="#cf3a22">가</text>
        </g>
      </g>

      {/* teacher, then child */}
      <g transform="translate(120 412) scale(2.35)">
        <Pair kind="loafer" color="#3a4a63" sole="#24221f" trim="#526685" lining="#d8b98f" />
      </g>
      <g transform="translate(488 500) scale(1.34)">
        <Pair kind="baby" color="#ffcf33" sole="#e0a800" trim="#fff" lining="#8a6200" left={-14} right={22} gap={20} />
      </g>
    </svg>
  )
}
