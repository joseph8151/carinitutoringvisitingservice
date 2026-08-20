/**
 * Wide hero illustration: two kids reading and stacking blocks with a chick,
 * on a soft grassy rise. Hand-drawn flat style to match the icon set.
 */
export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 800 280"
      className="mx-auto w-full max-w-3xl"
      role="img"
      aria-label="블록과 책으로 노는 아이들과 병아리 일러스트"
    >
      {/* ground */}
      <path d="M0 216c120-20 240-20 400-6s280 14 400-6v72H0Z" fill="#E4F7EF" />
      <path d="M0 232c140-14 260-14 400-2s260 10 400-4v50H0Z" fill="#8DE3C4" opacity="0.55" />

      {/* tree */}
      <rect x="708" y="176" width="10" height="40" rx="4" fill="#F0C22E" />
      <circle cx="695" cy="150" r="26" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
      <circle cx="722" cy="146" r="22" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
      <circle cx="708" cy="126" r="24" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />

      {/* left kid: reading a book */}
      <g>
        <ellipse cx="180" cy="222" rx="58" ry="10" fill="#263238" opacity="0.08" />
        <rect x="138" y="150" width="84" height="66" rx="32" fill="#84D7F5" stroke="#263238" strokeWidth="2" />
        <circle cx="180" cy="130" r="32" fill="#FFE3C7" stroke="#263238" strokeWidth="2" />
        <path d="M150 122a30 30 0 0 1 58-6c-10-8-40-10-58 6Z" fill="#263238" />
        <circle cx="171" cy="132" r="2.6" fill="#263238" />
        <circle cx="189" cy="132" r="2.6" fill="#263238" />
        <path d="M172 141q8 6 16 0" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="163" cy="138" r="4" fill="#FF9F87" opacity="0.6" />
        <circle cx="197" cy="138" r="4" fill="#FF9F87" opacity="0.6" />
        {/* open book held in lap */}
        <path d="M138 196 178 188 178 214 138 220Z" fill="#FFFFFF" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        <path d="M218 196 178 188 178 214 218 220Z" fill="#FFF9E8" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="130" cy="198" r="10" fill="#84D7F5" stroke="#263238" strokeWidth="2" />
        <circle cx="226" cy="198" r="10" fill="#84D7F5" stroke="#263238" strokeWidth="2" />
      </g>

      {/* chick between them */}
      <g transform="translate(340 178) scale(0.78)">
        <path d="M18 39c1-2 3-2 4 0M26 39c1-2 3-2 4 0" stroke="#263238" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="24" cy="26" rx="13" ry="11" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
        <circle cx="24" cy="15" r="9" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
        <path d="M24 6c1.5 0 2.5 1.4 2 3-1-.4-2-.4-2 0-1-.4-2-.4-2 0-.5-1.6.5-3 2-3Z" fill="#FF9F87" stroke="#263238" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="20" cy="14" r="1.7" fill="#263238" />
        <circle cx="28" cy="14" r="1.7" fill="#263238" />
        <circle cx="17" cy="18" r="2" fill="#FF9F87" opacity="0.7" />
        <circle cx="31" cy="18" r="2" fill="#FF9F87" opacity="0.7" />
      </g>

      {/* right kid: stacking blocks */}
      <g>
        <ellipse cx="540" cy="226" rx="62" ry="10" fill="#263238" opacity="0.08" />
        <rect x="496" y="156" width="88" height="70" rx="34" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
        <circle cx="540" cy="134" r="33" fill="#FFE3C7" stroke="#263238" strokeWidth="2" />
        <path
          d="M509 130a33 33 0 0 1 62-12c2 7 2 14-1 19-11-16-42-19-61-7Z"
          fill="#F0C22E"
        />
        <circle cx="531" cy="137" r="2.6" fill="#263238" />
        <circle cx="549" cy="137" r="2.6" fill="#263238" />
        <path d="M532 146q8 6 16 0" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="522" cy="144" r="4" fill="#FF9F87" opacity="0.7" />
        <circle cx="558" cy="144" r="4" fill="#FF9F87" opacity="0.7" />
        {/* stacked blocks beside */}
        <rect x="452" y="176" width="34" height="34" rx="5" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
        <text x="463" y="199" fontSize="16" fontWeight="700" fill="#263238">A</text>
        <rect x="588" y="176" width="34" height="34" rx="5" fill="#84D7F5" stroke="#263238" strokeWidth="2" />
        <text x="599" y="199" fontSize="16" fontWeight="700" fill="#263238">B</text>
        <rect x="596" y="140" width="30" height="30" rx="5" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
        <text x="606" y="161" fontSize="14" fontWeight="700" fill="#263238">C</text>
      </g>

      {/* floating balloon */}
      <g>
        <ellipse cx="660" cy="70" rx="17" ry="20" fill="#84D7F5" stroke="#263238" strokeWidth="2" />
        <path d="M660 90v40" stroke="#263238" strokeWidth="1.4" strokeDasharray="2 3" />
      </g>
      <g>
        <path
          d="M100 78a20 20 0 1 1 5-39.4A24 24 0 0 1 148 58a17 17 0 0 1-2 30h-46Z"
          fill="#FFFFFF"
          stroke="#263238"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
