import PaperShape from './art/PaperShape'
import { processSteps } from '../data/process'
import { scenes } from '../data/scenes'

export default function Visit() {
  return (
    <section id="home-tutoring" className="band">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="title">이렇게 만나요</h2>
            <p className="mt-5 max-w-[30rem] text-sub">
              학원으로 이동하는 시간을 줄이고, 아이가 가장 편안해하는 공간에서 수업합니다.
            </p>
          </div>
          <ol className="space-y-6">
            {processSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] items-center gap-x-6">
                <PaperShape index={index} label={String(index + 1)} className="w-full" />
                <div>
                  <h3 className="font-display font-extrabold text-lg">{step.title}</h3>
                  <p className="text-sub">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div id="a-day-with-karini" className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="title">매주 똑같은 수업은 심심하니까</h2>
            <p className="mt-5 max-w-[40rem]">
              월요일에는 영어 그림책을 읽고, 다음 수업에는 동물 카드로 단어 게임을 하고, 또 다른 날에는 미술 활동을
              영어와 결합할 수도 있습니다. 아이들은 어른보다 빠르게 지루함을 느낍니다. 그래서 수업 목표는 그대로 두고,
              아이의 반응에 따라 활동과 소재를 바꿔 갑니다.
            </p>
          </div>
          <dl className="space-y-5 lg:pt-2">
            {scenes.map((scene) => (
              <div key={scene.id}>
                <dt className="font-display font-extrabold text-lg">{scene.title}</dt>
                <dd className="text-sub">{scene.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
