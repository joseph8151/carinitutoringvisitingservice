import { scenes } from '../data/scenes'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function SceneIllustrations() {
  return (
    <section id="a-day-with-karini" className="scroll-mt-20 bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">ONE TUTORING, DIFFERENT EVERY DAY.</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            매주 똑같은 수업만 하지 않습니다.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-sub sm:text-base">
            월요일에는 영어 그림책을 읽고, 다음 수업에는 동물 카드를 가지고 단어 게임을 하고, 또 다른 날에는
            미술 활동을 영어와 결합할 수도 있습니다. 아이들은 어른보다 빠르게 지루함을 느낍니다. 그래서
            카리니는 수업의 기본 목표는 유지하면서도 아이의 반응에 따라 활동과 소재를 다양하게 구성하는
            수업을 지향합니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {scenes.map((scene, index) => (
            <Reveal key={scene.id} delayMs={index * 70}>
              <div className="flex h-full flex-col items-center text-center">
                <div className={`blob relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36 ${scene.bg}`}>
                  {scene.icons.map((icon, i) => (
                    <Icon
                      key={icon}
                      name={icon}
                      className={`absolute h-10 w-10 sm:h-12 sm:w-12 ${i === 0 ? '-translate-x-2 -translate-y-1' : 'translate-x-3 translate-y-3'}`}
                    />
                  ))}
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold text-brand-dark">{scene.title}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-sub">{scene.englishTitle}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-sub">{scene.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
