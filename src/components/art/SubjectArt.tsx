import type { ReactNode } from 'react'

const INK = '#22303d'

const drawings: Record<string, { bg: string; label: string; art: ReactNode }> = {
  english: {
    bg: '#f2cd66',
    label: '펼쳐 놓은 영어 그림책',
    art: (
      <g transform="rotate(-6 200 150)">
        <path d="M58 62H350V252H58Z" opacity=".16" transform="translate(8 9)" />
        <path d="M52 56H348V246H52Z" fill="#40618a" />
        <path d="M60 50C105 40 160 42 200 58C240 42 295 40 340 50V236C295 226 240 228 200 244C160 228 105 226 60 236Z" fill="#fff" />
        <path d="M200 58V244C190 238 180 235 170 233V49C181 51 191 54 200 58Z" fill="#dfe3e4" />
        <text x="112" y="170" textAnchor="middle" fontFamily="NanumSquareRound, sans-serif" fontWeight="800" fontSize="82" fill={INK}>
          Aa
        </text>
        <path d="M272 108C250 94 228 108 230 142C232 172 252 194 272 184C292 194 312 172 314 142C316 108 294 94 272 108Z" fill="#d7694f" />
        <path d="M272 108C290 98 310 110 314 142C312 172 292 194 272 184C296 166 298 130 272 108Z" fill="#b9543d" />
        <path d="M272 110C272 98 276 88 284 82" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M268 98C252 98 244 90 242 78C256 76 266 84 268 98Z" fill="#5f8b74" />
      </g>
    ),
  },
  korean: {
    bg: '#d3e3e9',
    label: '네모 칸 공책에 쓴 한글',
    art: (
      <g transform="rotate(4 200 150)">
        <path d="M70 34H330V274H70Z" opacity=".14" transform="translate(8 9)" />
        <path d="M70 34H330V274H70Z" fill="#fff" />
        <path d="M70 34H330V62H70Z" fill="#5f8b74" />
        <path d="M94 82H306V258H94ZM94 170H306M200 82V258" fill="none" stroke="#6aa88a" strokeWidth="3" />
        <path d="M94 126H306M94 214H306M147 82V258M253 82V258" stroke="#b9d8c8" strokeWidth="2" strokeDasharray="5 6" />
        <g fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M116 104V146C130 147 142 144 152 139M170 98V157M171 125H185" />
          <path d="M229 100H272V123H229ZM216 137H286M251 137V160" />
        </g>
        <g fill="none" stroke="#d7694f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M116 190H150C150 212 138 228 117 238M170 186V245M171 214H185" />
        </g>
        <g transform="translate(248 196) rotate(38)">
          <path d="M0 0L20 -9H128V9H20Z" fill="#f2cd66" />
          <path d="M0 0L20 -9V9Z" fill="#edcfa4" />
          <path d="M0 0L8 -3.6V3.6Z" fill={INK} />
          <path d="M112 -9H128V9H112Z" fill="#d7694f" />
        </g>
      </g>
    ),
  },
  art: {
    bg: '#ecbcaa',
    label: '길이가 제각각인 크레용',
    art: (
      <g>
        {[
          ['#d7694f', '#efc9bc', 58],
          ['#f2cd66', '#fff0bd', 26],
          ['#5f8b74', '#b9dcc9', 86],
          ['#40618a', '#b9c9ea', 40],
          ['#fff', '#e4e2de', 112],
          ['#22303d', '#8b867e', 66],
        ].map(([color, label, top], i) => (
          <g key={i} transform={`translate(${46 + i * 53} ${top})`}>
            <path d="M0 34L10 6Q20 -4 30 6L40 34V320H0Z" opacity=".16" transform="translate(7 5)" />
            <path d="M0 34L10 6Q20 -4 30 6L40 34V320H0Z" fill={String(color)} />
            <path d="M0 62H40V320H0Z" fill={String(label)} />
            <path d="M0 74H40M0 82H40" stroke={String(color)} strokeWidth="4" />
            <path d="M28 34H40V320H28Z" opacity=".1" />
          </g>
        ))}
      </g>
    ),
  },
  music: {
    bg: '#40618a',
    label: '실로폰과 채',
    art: (
      <g transform="rotate(-5 200 150)">
        <path d="M38 96L362 122V138L38 112ZM38 204L362 178V194L38 220Z" fill="#d6ab7c" />
        {['#d7694f', '#ecbcaa', '#f2cd66', '#a8bd87', '#6fa393', '#a6c8d6', '#fff'].map((color, i) => {
          const h = 204 - i * 19
          return (
            <g key={color} transform={`translate(${46 + i * 45} ${158 - h / 2})`}>
              <rect width="36" height={h} rx="4" opacity=".25" transform="translate(5 6)" />
              <rect width="36" height={h} rx="4" fill={color} />
              <circle cx="18" cy="17" r="4.5" fill={INK} opacity=".55" />
              <circle cx="18" cy={h - 17} r="4.5" fill={INK} opacity=".55" />
            </g>
          )
        })}
        <g transform="translate(196 170) rotate(28)">
          <path d="M0 0H210" stroke={INK} strokeWidth="16" opacity=".2" transform="translate(4 9)" />
          <path d="M0 0H210" stroke="#edcfa4" strokeWidth="9" strokeLinecap="round" />
          <circle r="19" fill="#d7694f" />
        </g>
      </g>
    ),
  },
  pe: {
    bg: '#bfd3c3',
    label: '바닥에 놓인 훌라후프와 공',
    art: (
      <g fill="none">
        <circle cx="136" cy="176" r="96" stroke={INK} strokeWidth="13" opacity=".14" transform="translate(6 8)" />
        <circle cx="136" cy="176" r="96" stroke="#f2cd66" strokeWidth="13" />
        <circle cx="258" cy="92" r="96" stroke={INK} strokeWidth="13" opacity=".14" transform="translate(6 8)" />
        <circle cx="258" cy="92" r="96" stroke="#fff" strokeWidth="13" />
        <circle cx="300" cy="222" r="58" fill={INK} opacity=".16" transform="translate(8 10)" />
        <circle cx="300" cy="222" r="58" fill="#d7694f" />
        <path d="M251 191C284 199 326 184 339 179M250 252C282 226 330 222 357 230M284 166C274 204 282 252 300 280" stroke="#fff" strokeWidth="6" />
      </g>
    ),
  },
}

export default function SubjectArt({ id, className = '' }: { id: string; className?: string }) {
  const drawing = drawings[id]
  if (!drawing) return null
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={drawing.label} className={className}>
      <rect width="400" height="300" fill={drawing.bg} />
      {drawing.art}
    </svg>
  )
}
