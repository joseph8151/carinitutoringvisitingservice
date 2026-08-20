export type IconKey =
  | 'blocks'
  | 'toy'
  | 'hangul'
  | 'palette'
  | 'music'
  | 'ball'
  | 'checklist'
  | 'globe'
  | 'cloud'
  | 'star'
  | 'rainbow'
  | 'pencil'
  | 'book'
  | 'note'
  | 'balloon'
  | 'house'
  | 'map'
  | 'chat'
  | 'chick'
  | 'flag'
  | 'sun'
  | 'backpack'
  | 'bus'
  | 'apple'
  | 'rocket'
  | 'teddy'
  | 'puzzle'

export interface ProgramCard {
  id: string
  eyebrow: string
  title: string
  englishTitle: string
  copy: string
  tags: string[]
  icon: IconKey
  accent: 'yellow' | 'sky' | 'coral' | 'mint' | 'pink' | 'orange'
}
