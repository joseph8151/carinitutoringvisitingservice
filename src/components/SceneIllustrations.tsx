import { scenes } from '../data/scenes'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function SceneIllustrations() {
  return (
    <section id="a-day-with-karini" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">A DAY WITH KARINI</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            배우고, 그리고, 노래하고, 움직이고
          </h2>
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
