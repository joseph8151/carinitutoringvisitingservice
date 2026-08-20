/**
 * A tutor's car driving toward a house where a child is waiting at the door.
 */
export default function HomeVisitIllustration() {
  return (
    <svg
      viewBox="0 0 720 260"
      className="mx-auto w-full max-w-2xl"
      role="img"
      aria-label="선생님의 자동차가 아이가 기다리는 집으로 향하는 일러스트"
    >
      {/* ground */}
      <path d="M0 210h720v6H0Z" fill="#263238" opacity="0.12" />
      <path d="M0 216h720v34H0Z" fill="#FFFFFF" opacity="0.35" />

      {/* house */}
      <g>
        <path d="M470 128 560 66 650 128" fill="none" stroke="#263238" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="486" y="126" width="148" height="90" rx="4" fill="#FFFFFF" stroke="#263238" strokeWidth="2.5" />
        <rect x="502" y="150" width="30" height="30" rx="4" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
        <rect x="590" y="150" width="30" height="30" rx="4" fill="#8ED8F8" stroke="#263238" strokeWidth="2" />
        <rect x="546" y="176" width="30" height="40" rx="3" fill="#FF9F87" stroke="#263238" strokeWidth="2" />
        <circle cx="571" cy="196" r="1.8" fill="#263238" />
      </g>

      {/* waiting child at the door */}
      <g>
        <ellipse cx="524" cy="222" rx="18" ry="5" fill="#263238" opacity="0.1" />
        <rect x="510" y="196" width="28" height="24" rx="12" fill="#FFD84D" stroke="#263238" strokeWidth="2" />
        <circle cx="524" cy="186" r="14" fill="#FFE3C7" stroke="#263238" strokeWidth="2" />
        <path d="M512 182a12 12 0 0 1 24-2c-4-4-18-5-24 2Z" fill="#4A3527" />
        <circle cx="520" cy="187" r="1.5" fill="#263238" />
        <circle cx="528" cy="187" r="1.5" fill="#263238" />
        <path d="M528 178c6-2 10 2 8 8" stroke="#263238" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>

      {/* car */}
      <g>
        <ellipse cx="180" cy="222" rx="90" ry="8" fill="#263238" opacity="0.1" />
        <path
          d="M70 200c0-20 14-30 34-30h30l18-22c4-5 10-8 16-8h30c8 0 14 5 16 12l6 18h20c14 0 24 10 24 24v10H70Z"
          fill="#8ED8F8"
          stroke="#263238"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M162 170l12-22h30c5 0 9 3 10 8l5 14Z" fill="#DDF4FF" stroke="#263238" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="118" cy="204" r="18" fill="#263238" />
        <circle cx="118" cy="204" r="7" fill="#FFF9E9" />
        <circle cx="222" cy="204" r="18" fill="#263238" />
        <circle cx="222" cy="204" r="7" fill="#FFF9E9" />
        <rect x="70" y="182" width="18" height="10" rx="3" fill="#FFD84D" />
        {/* tutor waving through the window */}
        <circle cx="188" cy="182" r="10" fill="#FFE3C7" stroke="#263238" strokeWidth="1.6" />
        <path d="M180 178a9 9 0 0 1 17-2c-5-4-13-5-17 2Z" fill="#4A3527" />
        <path d="M204 172l6-6" stroke="#263238" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* motion lines */}
      <g stroke="#263238" strokeWidth="2" strokeLinecap="round" opacity="0.35">
        <path d="M20 190h22" />
        <path d="M12 204h26" />
        <path d="M22 218h20" />
      </g>

      {/* small clouds */}
      <path
        d="M330 60a14 14 0 1 1 3-27.6A17 17 0 0 1 366 44a12 12 0 0 1-1 21h-35Z"
        fill="#FFFFFF"
        stroke="#263238"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
