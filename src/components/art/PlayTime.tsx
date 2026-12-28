/** Toys on the mat: a teddy, stacking rings and wooden letter blocks. */
export default function PlayTime({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label="곰 인형과 고리 쌓기, 글자 블록">
      <rect width="600" height="420" fill="#f8e3a3" />
      <rect y="322" width="600" height="98" fill="#ecbcaa" />
      <g opacity=".17">
        <ellipse cx="196" cy="368" rx="132" ry="18" />
        <ellipse cx="385" cy="364" rx="74" ry="13" />
        <ellipse cx="506" cy="372" rx="84" ry="13" />
      </g>

      {/* teddy */}
      <g>
        <circle cx="126" cy="98" r="32" fill="#a8784f" />
        <circle cx="240" cy="98" r="32" fill="#a8784f" />
        <circle cx="126" cy="98" r="17" fill="#e3c299" />
        <circle cx="240" cy="98" r="17" fill="#e3c299" />
        <path d="M112 236C76 246 64 288 82 302C100 312 124 286 134 262Z" fill="#a8784f" />
        <path d="M254 236C290 246 302 288 284 302C266 312 242 286 232 262Z" fill="#a8784f" />
        <ellipse cx="183" cy="286" rx="82" ry="84" fill="#bb8a5e" />
        <ellipse cx="183" cy="296" rx="50" ry="56" fill="#e3c299" />
        <ellipse cx="183" cy="154" rx="88" ry="78" fill="#bb8a5e" />
        <ellipse cx="183" cy="180" rx="37" ry="29" fill="#efd9ba" />
        <ellipse cx="183" cy="167" rx="13" ry="9" fill="#22303d" />
        <path d="M183 176V186M170 188Q183 200 196 188" fill="none" stroke="#22303d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="148" cy="148" r="7" fill="#22303d" />
        <circle cx="218" cy="148" r="7" fill="#22303d" />
        <path d="M183 232L142 212V254ZM183 232L224 212V254Z" fill="#d7694f" />
        <circle cx="183" cy="233" r="10" fill="#b9543d" />
        <ellipse cx="112" cy="348" rx="40" ry="30" fill="#a8784f" />
        <ellipse cx="254" cy="348" rx="40" ry="30" fill="#a8784f" />
        <ellipse cx="108" cy="350" rx="20" ry="16" fill="#e3c299" />
        <ellipse cx="258" cy="350" rx="20" ry="16" fill="#e3c299" />
      </g>

      {/* stacking rings */}
      <g>
        <rect x="377" y="176" width="16" height="180" rx="8" fill="#d6ab7c" />
        <rect x="318" y="348" width="134" height="18" rx="9" fill="#a8784f" />
        <rect x="322" y="314" width="126" height="35" rx="17.5" fill="#d7694f" />
        <rect x="332" y="280" width="106" height="35" rx="17.5" fill="#fff" />
        <rect x="341" y="246" width="88" height="35" rx="17.5" fill="#5f8b74" />
        <rect x="350" y="212" width="70" height="35" rx="17.5" fill="#40618a" />
        <circle cx="385" cy="184" r="20" fill="#d7694f" />
      </g>

      {/* blocks */}
      <g textAnchor="middle" fontFamily="NanumSquareRound, sans-serif" fontWeight="800" fontSize="52">
        <rect x="462" y="294" width="80" height="80" rx="7" fill="#40618a" />
        <rect x="471" y="303" width="62" height="62" rx="4" fill="#fff" />
        <text x="502" y="353" fill="#40618a">B</text>
        <g transform="rotate(-7 500 250)">
          <rect x="460" y="212" width="80" height="80" rx="7" fill="#5f8b74" />
          <rect x="469" y="221" width="62" height="62" rx="4" fill="#fff" />
          <text x="500" y="271" fill="#5f8b74">가</text>
        </g>
      </g>
    </svg>
  )
}
