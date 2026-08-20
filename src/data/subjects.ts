import type { IconKey } from './types'

export interface SubjectDeepDive {
  id: string
  eyebrow: string
  hook: string
  paragraph: string
  examples: string[]
  closing?: string
  icon: IconKey
  accent: 'yellow' | 'sky' | 'coral' | 'mint' | 'pink' | 'orange'
  targetId: string
}

/** Deeper, essay-style copy for each subject — shown right after the quick-scan Programs grid. */
export const subjectDeepDives: SubjectDeepDive[] = [
  {
    id: 'english',
    eyebrow: 'ENGLISH',
    hook: '영어를 공부하기 전에, 영어와 먼저 친해집니다.',
    paragraph:
      '만 2~4세 아이에게 영어는 책상에 오래 앉아 배우는 과목이 아닙니다. 노래를 듣고, 장난감을 만지고, 그림책을 읽고, 선생님과 놀면서 자연스럽게 영어 소리를 접합니다. 연령과 수준이 올라가면 파닉스, 리딩, 스피킹, 라이팅까지 단계적으로 연결합니다.',
    examples: [
      '영어 노래와 율동',
      'Story Book Reading',
      'Vocabulary Play',
      'Phonics',
      'CVC Words',
      'Sight Words',
      'Reading Comprehension',
      'Speaking',
      'Writing',
      'Grammar',
      '국제학교 영어',
      '영어유치원·어학원 레벨테스트 준비',
    ],
    closing: 'Play English부터 Academic English까지. 아이의 첫 영어도, 국제학교를 준비하는 영어도 카리니에서 시작할 수 있습니다.',
    icon: 'blocks',
    accent: 'yellow',
    targetId: 'p-english',
  },
  {
    id: 'korean',
    eyebrow: 'KOREAN',
    hook: '말은 잘하는데 글쓰기를 어려워한다면?',
    paragraph:
      '한글 수업 역시 아이마다 출발점이 다릅니다. 글자를 처음 만나는 유아에게는 놀이와 그림을 활용하고, 초등학생에게는 읽기·어휘·문장 만들기·독해·글쓰기까지 단계적으로 진행합니다. 단순히 글자를 읽는 것을 넘어 자기 생각을 우리말로 정확하게 표현하는 힘을 길러주는 것이 목표입니다.',
    examples: [
      '자음·모음 익히기',
      '낱말 읽기',
      '받아쓰기',
      '어휘 확장',
      '그림 보고 이야기하기',
      '문장 만들기',
      '책 읽기',
      '독해',
      '일기 쓰기',
      '초등 글쓰기',
      '발표와 표현',
    ],
    icon: 'hangul',
    accent: 'pink',
    targetId: 'p-korean',
  },
  {
    id: 'art',
    eyebrow: 'ART',
    hook: '정답이 없는 수업도 필요합니다.',
    paragraph:
      '카리니 미술은 단순히 예쁜 결과물을 만드는 시간이 아닙니다. 색을 선택하고, 재료를 만지고, 아이가 머릿속에 있는 것을 자유롭게 표현합니다. 크레용, 물감, 색종이, 클레이 등 다양한 재료를 활용하여 연령에 맞는 미술 활동을 진행합니다.',
    examples: ['Drawing', 'Painting', 'Collage', 'Clay Art', 'Color Play', 'Craft', 'Seasonal Art', 'Story + Art', '영어 미술 수업'],
    closing: '오늘 아이가 만든 그림에는 아이만의 이야기가 있습니다.',
    icon: 'palette',
    accent: 'mint',
    targetId: 'p-art',
  },
  {
    id: 'music',
    eyebrow: 'MUSIC',
    hook: '음악은 아이가 가장 즐겁게 반응하는 언어 중 하나입니다.',
    paragraph:
      '노래하고, 리듬을 따라 하고, 소리를 구별하며 자연스럽게 음악적 감각을 키워갑니다. 어린 연령은 놀이와 리듬 중심으로, 연령이 올라가면 악기 및 기초 음악교육과 연결할 수 있습니다.',
    examples: ['Singing', 'Rhythm Play', 'Movement', 'Musical Games', '악기 탐색', '기초 피아노', '음감 활동', '영어 동요', 'Story + Music'],
    icon: 'music',
    accent: 'sky',
    targetId: 'p-music',
  },
  {
    id: 'pe',
    eyebrow: 'PHYSICAL ACTIVITY',
    hook: '앉아 있는 것보다 움직이는 것을 좋아하는 아이에게.',
    paragraph:
      '아이들은 몸을 움직이며 많은 것을 배웁니다. 점프하고, 던지고, 균형을 잡고, 선생님의 지시에 따라 움직이면서 신체 조절 능력과 자신감을 키워갑니다. 실내 또는 수업 가능한 공간의 환경에 따라 프로그램을 구성합니다.',
    examples: ['Balance', 'Coordination', 'Ball Play', 'Jumping', 'Kids Fitness', 'Stretching', 'Rhythm Movement', '놀이 체육', '영어 체육'],
    closing: '에너지가 많은 것도 아이의 훌륭한 재능입니다. 카리니는 그 에너지를 좋은 방향으로 움직이게 합니다.',
    icon: 'ball',
    accent: 'orange',
    targetId: 'p-pe',
  },
]
