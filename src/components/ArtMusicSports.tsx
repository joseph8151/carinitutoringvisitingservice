import Icon from './icons/Icon'
import Reveal from './Reveal'
import WaveDivider from './decor/WaveDivider'
import type { IconKey } from '../data/types'

interface Block {
  id: string
  eyebrow: string
  title: string
  englishTitle: string
  copy: string
  note?: string
  tags: string[]
  icon: IconKey
  bg: string
}

const blocks: Block[] = [
  {
    id: 'am-art',
    eyebrow: '방문 미술수업',
    title: 'Private Art Class',
    englishTitle: '그리고, 만들고, 표현하는 시간',
    copy: '학원처럼 정해진 커리큘럼이 아니라 집에서 편안하게 진행되는 프라이빗 미술 수업입니다. Drawing, Painting, Craft로 아이만의 창의 표현을 키웁니다.',
    tags: ['Drawing', 'Painting', 'Craft', 'Creative Art', '만들기', '색채 활동', '소근육 발달', '창의 표현'],
    icon: 'palette',
    bg: 'bg-[#EAF9F1]',
  },
  {
    id: 'am-music',
    eyebrow: '방문 음악수업',
    title: 'Music Class',
    englishTitle: '노래하고, 두드리고, 연주하며',
    copy: '피아노, 리듬 놀이, 유아 음악부터 기초 악기와 Singing까지. 아이의 리듬감과 표현력을 자연스럽게 키우는 시간입니다.',
    note: '지역과 교사 가능 여부에 따라 매칭됩니다.',
    tags: ['피아노', '리듬', '음악 놀이', '유아 음악', '기초 악기', 'Singing', 'Music & Movement'],
    icon: 'music',
    bg: 'bg-brand-pastel-yellow',
  },
  {
    id: 'am-sports',
    eyebrow: '방문 체육수업',
    title: 'Sports & Movement',
    englishTitle: '책상 밖에서도 아이는 성장합니다.',
    copy: 'Coordination, Balance, Ball Play, Stretching 등 기초 신체 활동으로 몸과 마음이 함께 자라는 시간을 만듭니다.',
    note: '실내뿐 아니라 아파트 커뮤니티 시설, 공원 등 협의 가능한 공간에서도 진행할 수 있습니다.',
    tags: ['유아 체육', '기초 신체활동', 'Coordination', 'Balance', 'Ball Play', 'Stretching', 'Movement', 'Outdoor Activity', '기초 스포츠'],
    icon: 'ball',
    bg: 'bg-brand-pastel-blue',
  },
]

export default function ArtMusicSports() {
  return (
    <section className="bg-brand-cream">
      <WaveDivider color="#FFF9E8" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">ART · MUSIC · SPORTS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            배우고, 그리고, 노래하고, 움직이고
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            영어와 학습만이 아니라, 아이의 감성과 몸이 함께 자라는 수업도 카리니 튜터링에서 상담할 수 있습니다.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {blocks.map((block, index) => (
            <Reveal key={block.id} delayMs={index * 80}>
              <div
                id={block.id}
                className={`scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-[2rem] p-7 sm:p-9 md:grid-cols-[auto_1fr] ${block.bg}`}
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white/70 md:h-28 md:w-28">
                  <Icon name={block.icon} className="h-14 w-14 md:h-16 md:w-16" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-dark/60">{block.eyebrow}</p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-brand-dark sm:text-2xl">{block.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-dark/70">{block.englishTitle}</p>
                  <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-brand-dark/80 sm:text-sm">{block.copy}</p>
                  {block.note && (
                    <p className="mt-2 text-[12.5px] font-semibold text-brand-dark/60">{block.note}</p>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {block.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-white/80 px-3 py-1.5 text-[12px] font-bold text-brand-dark"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
