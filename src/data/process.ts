export interface ProcessStep {
  step: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  { step: 'STEP 01', title: '상담 신청', description: '지역, 아이의 나이, 원하는 수업을 알려주세요.' },
  { step: 'STEP 02', title: '매니저 상담', description: '현재 수준과 아이의 성향, 수업 목표를 확인합니다.' },
  { step: 'STEP 03', title: '튜터 매칭', description: '지역과 일정, 과목을 고려하여 적합한 선생님을 찾아드립니다.' },
  { step: 'STEP 04', title: '첫 수업', description: '집에서 편안하게 카리니 수업을 시작합니다.' },
  { step: 'STEP 05', title: '아이에게 맞게 조정', description: '필요하면 수업 난이도, 교재, 활동 비중 등을 조정합니다.' },
]
