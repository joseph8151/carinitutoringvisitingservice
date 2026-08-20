export interface AreaGroup {
  city: string
  places: string[]
}

export const areaGroups: AreaGroup[] = [
  { city: '서울', places: ['강남', '서초', '송파', '용산', '성동', '목동'] },
  { city: '경기', places: ['분당', '판교', '일산', '김포', '동탄', '수원'] },
  { city: '인천', places: ['송도'] },
  { city: '그 외 광역시', places: ['부산', '대구', '대전', '광주', '울산', '세종'] },
]

/** What the manager asks for during the intro call — shown as a checklist in the Areas section. */
export const consultationChecklist: string[] = [
  '거주 지역',
  '아이 나이',
  '원하는 과목',
  '현재 학습 수준',
  '희망 수업 요일',
  '희망 시간',
  '원하는 선생님 스타일',
  '놀이식 / 학습식 여부',
  '방문수업 / 온라인수업 여부',
]
