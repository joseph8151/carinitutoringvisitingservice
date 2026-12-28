import { Pair } from './Shoes'

/** Laid out by the front door: the teacher's shoes and lesson things, then the child's shoes. */
export default function FlatLay({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 720"
      className={`overflow-visible ${className}`}
      role="img"
      aria-label="나란히 놓인 선생님 신발과 오리 얼굴 아기 신발, 그 옆의 수업 가방과 그림책"
    >
      {/* canvas lesson bag with a picture book */}
      <g transform="translate(478 24) rotate(5)">
        <path d="M14 96H292L280 330H28Z" opacity=".12" transform="translate(12 14)" />
        <g transform="rotate(-7 100 70)">
          <rect x="44" y="6" width="116" height="170" rx="3" fill="#d7694f" />
          <rect x="44" y="6" width="13" height="170" rx="3" fill="#b9543d" />
          <circle cx="110" cy="52" r="22" fill="#f2cd66" />
        </g>
        <g transform="rotate(5 220 70)">
          <rect x="164" y="30" width="96" height="140" rx="3" fill="#5f8b74" />
          <path d="M182 52H242M182 66H222" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path d="M84 106C84 -46 222 -46 222 106" fill="none" stroke="#d8c7a6" strokeWidth="13" />
        <path d="M12 98H294L284 318Q283 330 271 330H35Q23 330 22 318Z" fill="#f6eddc" />
        <path d="M12 98H294L293 122H13Z" fill="#e8dbc2" />
        <path d="M216 122H293L284 318Q283 330 271 330H238Z" fill="#e8dbc2" opacity=".45" />
        <path d="M72 122V146M96 122V146M210 122V146M234 122V146" stroke="#d8c7a6" strokeWidth="4" strokeLinecap="round" />
        <text
          x="150"
          y="238"
          textAnchor="middle"
          fontFamily="NanumSquareRound, sans-serif"
          fontWeight="800"
          fontSize="40"
          letterSpacing="-2"
          fill="#22364b"
        >
          카리니
        </text>
      </g>

      {/* wooden blocks */}
      <g textAnchor="middle" fontFamily="NanumSquareRound, sans-serif" fontWeight="800" fontSize="46">
        <g transform="translate(132 92) rotate(-9)">
          <rect width="84" height="84" rx="8" opacity=".12" transform="translate(8 10)" />
          <rect width="84" height="84" rx="8" fill="#e6c79b" />
          <rect x="8" y="8" width="68" height="68" rx="4" fill="#f4e2c5" />
          <text x="42" y="58" fill="#40618a">
            A
          </text>
        </g>
        <g transform="translate(256 140) rotate(7)">
          <rect width="84" height="84" rx="8" opacity=".12" transform="translate(8 10)" />
          <rect width="84" height="84" rx="8" fill="#e6c79b" />
          <rect x="8" y="8" width="68" height="68" rx="4" fill="#f4e2c5" />
          <text x="42" y="58" fill="#d7694f">
            가
          </text>
        </g>
      </g>

      {/* crayon */}
      <g transform="translate(600 412) rotate(18)">
        <path d="M0 0H84L104 10L84 20H0Z" opacity=".12" transform="translate(5 8)" />
        <path d="M0 0H84L104 10L84 20H0Z" fill="#5f8b74" />
        <rect x="14" width="54" height="20" fill="#c5d8cb" />
      </g>

      <g transform="translate(40 322) scale(2.8)">
        <Pair kind="loafer" color="#35465c" sole="#22303d" trim="#4b6079" lining="#dcc4a0" />
      </g>
      <g className="hop-in">
        <g transform="translate(514 506) scale(1.5)">
          <Pair kind="baby" color="#f2cd66" sole="#d9ae3f" trim="#fff" lining="#a07c2c" left={-12} right={19} gap={18} />
        </g>
      </g>
    </svg>
  )
}
