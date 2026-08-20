export interface ProcessStep {
  step: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  { step: 'STEP 01', title: '상담 신청', description: '아이의 연령, 지역, 원하는 수업을 알려주세요.' },
  { step: 'STEP 02', title: '수업 방향 상담', description: '현재 수준과 목표를 확인합니다.' },
  { step: 'STEP 03', title: 'Tutor Matching', description: '지역과 수업에 맞는 선생님을 확인합니다.' },
  { step: 'STEP 04', title: '수업 시작', description: '아이에게 맞는 방식으로 방문 수업을 시작합니다.' },
]
