import Icon from '../icons/Icon'
import type { IconKey } from '../../data/types'

interface Shape {
  icon: IconKey
  className: string
  size: string
  delay?: string
}

const shapes: Shape[] = [
  { icon: 'cloud', className: 'top-4 left-[4%] animate-float-slow', size: 'w-16 h-16 md:w-24 md:h-24' },
  { icon: 'star', className: 'top-[10%] right-[8%] animate-float', size: 'w-10 h-10 md:w-14 md:h-14' },
  { icon: 'rainbow', className: 'bottom-[18%] left-[6%] animate-float-slow', size: 'w-14 h-14 md:w-20 md:h-20' },
  { icon: 'pencil', className: 'top-[38%] right-[2%] animate-wiggle', size: 'w-10 h-10 md:w-14 md:h-14' },
  { icon: 'balloon', className: 'bottom-[8%] right-[16%] animate-float', size: 'w-10 h-10 md:w-12 md:h-12' },
  { icon: 'cloud', className: 'bottom-[30%] right-[30%] animate-float-slow', size: 'w-10 h-10 md:w-14 md:h-14' },
  { icon: 'chick', className: 'bottom-[4%] left-[22%] animate-float', size: 'w-12 h-12 md:w-16 md:h-16' },
]

export default function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {shapes.map((shape, i) => (
        <div key={i} className={`absolute opacity-80 ${shape.className}`}>
          <Icon name={shape.icon} className={shape.size} />
        </div>
      ))}
    </div>
  )
}
