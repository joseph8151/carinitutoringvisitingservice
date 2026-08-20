/**
 * Wide hero illustration: a tutor reading with a child, a second child
 * stacking blocks, and a chick, on a soft grassy rise. Hand-drawn flat
 * style to match the icon set.
 */
export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 800 280"
      className="mx-auto w-full max-w-3xl"
      role="img"
      aria-label="선생님과 책을 읽는 아이, 블록을 쌓는 아이, 병아리 일러스트"
    >
      {/* ground */}
      <path d="M0 216c120-20 240-20 400-6s280 14 400-6v72H0Z" fill="#E4F7EF" />
      <path d="M0 232c140-14 260-14 400-2s260 10 400-4v50H0Z" fill="#8DE3C4" opacity="0.55" />

      {/* tree */}
      <rect x="708" y="176" width="10" height="40" rx="4" fill="#F0C22E" />
      <circle cx="695" cy="150" r="26" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
      <circle cx="722" cy="146" r="22" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
      <circle cx="708" cy="126" r="24" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />

      {/* tutor: reading with a small child */}
      <g>
        <ellipse cx="168" cy="224" rx="66" ry="10" fill="#263238" opacity="0.08" />
        {/* flowing hair behind tutor */}
        <path d="M116 150a48 48 0 0 1 96-6c4 20 0 46-10 66h-78c-10-20-13-44-8-60Z" fill="#4A3527" />
        <rect x="128" y="150" width="82" height="70" rx="34" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
        <circle cx="169" cy="126" r="30" fill="#FFE3C7" stroke="#263238" strokeWidth="2" />
        <path d="M141 118a28 28 0 0 1 56-4c-8-8-38-10-56 4Z" fill="#4A3527" />
        <circle cx="160" cy="128" r="2.6" fill="#263238" />
        <circle cx="178" cy="128" r="2.6" fill="#263238" />
        <path d="M161 137q8 6 16 0" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="152" cy="134" r="4" fill="#FF9F87" opacity="0.6" />
        <circle cx="186" cy="134" r="4" fill="#FF9F87" opacity="0.6" />

        {/* small child sitting in front, looking at the book */}
        <ellipse cx="248" cy="228" rx="34" ry="8" fill="#263238" opacity="0.07" />
        <rect x="222" y="196" width="52" height="38" rx="19" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
        <circle cx="248" cy="184" r="20" fill="#FFE9D6" stroke="#263238" strokeWidth="2" />
        <path d="M230 179a18 18 0 0 1 36-3c-6-5-26-7-36 3Z" fill="#263238" />
        <circle cx="242" cy="186" r="1.8" fill="#263238" />
        <circle cx="254" cy="186" r="1.8" fill="#263238" />
        <path d="M243 192q5 3.5 10 0" stroke="#263238" strokeWidth="1.6" fill="none" strokeLinecap="round" />

        {/* open book shared between them */}
        <path d="M158 196 200 188 200 214 158 220Z" fill="#FFFFFF" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        <path d="M242 196 200 188 200 214 242 220Z" fill="#FFF9E9" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="150" cy="198" r="10" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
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
        <rect x="588" y="176" width="34" height="34" rx="5" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
        <text x="599" y="199" fontSize="16" fontWeight="700" fill="#263238">B</text>
        <rect x="596" y="140" width="30" height="30" rx="5" fill="#8DE3C4" stroke="#263238" strokeWidth="2" />
        <text x="606" y="161" fontSize="14" fontWeight="700" fill="#263238">C</text>
      </g>

      {/* floating balloon */}
      <g>
        <ellipse cx="660" cy="70" rx="17" ry="20" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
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
