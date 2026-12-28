import type { ReactNode } from 'react'
import { ageProgramGroups, type AgeProgram } from '../data/ages'
import PlayTime from './art/PlayTime'
import { Pair } from './art/Shoes'

/** Shoes grow with the child. Scale is relative to the oldest group. */
const shoes: Record<Exclude<AgeProgram['character'], 'toddler'>, { scale: number; pair: ReactNode }> = {
  preschool: {
    scale: 0.7,
    pair: <Pair kind="velcro" color="#d7694f" trim="#f2cd66" lining="#8a4335" left={7} right={11} gap={10} />,
  },
  kinder: {
    scale: 0.84,
    pair: <Pair kind="indoor" color="#fff" sole="#dfe4e4" trim="#5f8b74" lining="#8f9a9a" left={-4} right={3} />,
  },
  elementary: {
    scale: 1,
    pair: <Pair kind="sneaker" color="#40618a" trim="#e8edf6" lining="#273f5e" left={-2} right={5} gap={8} />,
  },
}

export default function Ages() {
  return (
    <section id="ages" className="band">
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
          <PlayTime className="block aspect-[10/7] w-full rounded-[1.75rem]" />
          <div>
            <h2 className="title">만 2세, 첫 수업은 놀이부터 시작해요</h2>
            <p className="mt-5 max-w-[34rem] text-lg">
              카리니 수업은 보통 만 2세에 시작합니다. 이 나이에는 배우는 것보다 선생님과 즐거운 시간을 보내는 것이
              먼저예요. 노래를 부르고, 그림책을 넘기고, 장난감을 만지고, 몸을 움직이면서 자연스럽게 수업에 익숙해집니다.
            </p>
            <a href="#contact" className="btn mt-7">
              만 2세 수업 상담하기
            </a>
          </div>
        </div>

        <h2 className="mt-20 font-display font-extrabold text-[1.4rem] tracking-[-0.04em] lg:mt-32 lg:text-[1.75rem]">신발이 커지면 수업도 자라요</h2>
        <div className="mt-7 grid gap-y-9 sm:grid-cols-3 sm:gap-x-10">
          {ageProgramGroups.map((group) => {
            // Toddlers have the large introduction above.
            if (group.character === 'toddler') return null
            const { scale, pair } = shoes[group.character]
            return (
              <div key={group.id} className="grid grid-cols-[6.5rem_1fr] gap-x-5 sm:block">
                <svg viewBox="0 0 160 124" aria-hidden="true" className="w-full self-start sm:max-w-48">
                  <g transform={`translate(${8 * scale} ${118 - 112 * scale}) scale(${scale})`}>{pair}</g>
                </svg>
                <div className="sm:mt-5">
                  <h3 className="font-display font-extrabold text-[1.2rem] leading-normal tracking-[-0.03em]">
                    {group.range}
                    <br />
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sub">{group.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
