export interface AreaGroup {
  city: string
  places: string[]
}

export const areaGroups: AreaGroup[] = [
  { city: '서울', places: ['강남', '서초', '송파', '용산', '성동', '목동'] },
  { city: '경기', places: ['분당', '판교', '일산', '김포', '동탄', '수원'] },
  { city: '인천', places: ['송도'] },
  { city: '그 외 광역시', places: ['부산', '대구', '대전'] },
]
