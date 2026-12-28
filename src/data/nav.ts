export interface NavLink {
  label: string
  href: string
}

export const mainNavLinks: NavLink[] = [
  { label: '수업 과목', href: '#programs' },
  { label: '연령별 수업', href: '#ages' },
  { label: '진행 과정', href: '#home-tutoring' },
  { label: '선생님', href: '#tutors' },
  { label: '국제학교', href: '#international-school' },
  { label: '레벨테스트', href: '#level-test' },
  { label: '지역', href: '#areas' },
  { label: '자주 묻는 질문', href: '#faq' },
]
