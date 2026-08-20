import { ageProgramGroups, type AgeProgram } from '../data/ages'
import Reveal from './Reveal'

const cardStyle: Record<AgeProgram['character'], { bg: string; face: string; size: number }> = {
  toddler: { bg: 'bg-brand-pastel-yellow', face: '#FFE3C7', size: 34 },
  preschool: { bg: 'bg-brand-sky-light', face: '#FFE9D6', size: 38 },
  kinder: { bg: 'bg-[#E4F7EF]', face: '#FFE3C7', size: 42 },
  elementary: { bg: 'bg-brand-pink/40', face: '#F0C9A0', size: 46 },
}

function AgeCharacter({ character }: { character: AgeProgram['character'] }) {
  const s = cardStyle[character]
  const r = s.size / 2
  const cx = 40
  const cy = 40
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 sm:h-20 sm:w-20">
      <circle cx={cx} cy={cy} r={r} fill={s.face} stroke="#263238" strokeWidth="2" />
      <path
        d={`M${cx - r} ${cy - r * 0.1} A ${r} ${r} 0 0 1 ${cx + r} ${cy - r * 0.1} A ${r * 1.15} ${r * 1.15} 0 0 0 ${cx - r} ${cy - r * 0.1} Z`}
        fill="#4A3527"
      />
      <circle cx={cx - r * 0.32} cy={cy + r * 0.05} r="2" fill="#263238" />
      <circle cx={cx + r * 0.32} cy={cy + r * 0.05} r="2" fill="#263238" />
      <path
        d={`M${cx - r * 0.28} ${cy + r * 0.4}q${r * 0.28} ${r * 0.22} ${r * 0.56} 0`}
        stroke="#263238"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={cx - r * 0.55} cy={cy + r * 0.2} r="3" fill="#FF9F87" opacity="0.6" />
      <circle cx={cx + r * 0.55} cy={cy + r * 0.2} r="3" fill="#FF9F87" opacity="0.6" />
    </svg>
  )
}

export default function AgePrograms() {
  return (
    <section id="ages" className="scroll-mt-20 bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">AGE-BASED PROGRAMS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            나이에 맞게 달라지는 Karini Class
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-10 hidden h-1 rounded-full bg-white lg:block" aria-hidden="true" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {ageProgramGroups.map((group, index) => (
              <Reveal key={group.id} delayMs={index * 80}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-sm sm:h-28 sm:w-28 ${cardStyle[group.character].bg}`}
                  >
                    <AgeCharacter character={group.character} />
                  </div>
                  <span className="mt-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-dark shadow-sm">
                    {group.range}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-brand-dark">{group.title}</h3>
                  <p className="mt-2 max-w-[220px] text-[12.5px] leading-relaxed text-brand-sub">{group.description}</p>
                  <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {group.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-dark/70 ring-1 ring-brand-dark/5"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
