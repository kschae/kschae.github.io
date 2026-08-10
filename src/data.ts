export type Project = {
  title: string
  eyebrow: string
  description: string
  tags: string[]
  repository: string
  live?: string
  visual: 'diary' | 'calculator' | 'streamlit' | 'experiment'
  tone: 'green' | 'orange' | 'blue' | 'violet'
}

export const projects: Project[] = [
  {
    title: 'GAMSA Diary',
    eyebrow: 'Gratitude journal · 2026',
    description:
      '매일의 감사와 감정을 기록하는 감성 저널. 달력, 연속 기록, 감사 항아리와 데이터 백업까지 한 흐름에 담았습니다.',
    tags: ['JavaScript', 'Supabase', 'LocalStorage'],
    repository: 'https://github.com/kschae/gamsa-diary',
    live: 'https://gamsa-diary-theta.vercel.app',
    visual: 'diary',
    tone: 'green',
  },
  {
    title: 'My Calculator',
    eyebrow: 'Everyday utility · 2026',
    description:
      '필요한 계산을 빠르고 명확하게 끝내기 위한 웹 계산기. 작은 도구에도 읽기 쉬운 구조와 즉각적인 피드백을 담았습니다.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repository: 'https://github.com/kschae/my-calculator',
    live: 'https://my-calculator-skil1.vercel.app',
    visual: 'calculator',
    tone: 'orange',
  },
  {
    title: 'Streamlit First',
    eyebrow: 'Data application · 2024',
    description:
      'Python 데이터를 인터랙티브한 화면으로 빠르게 연결해 본 Streamlit 프로젝트. 분석에서 사용 경험까지의 거리를 줄였습니다.',
    tags: ['Python', 'Streamlit', 'Data'],
    repository: 'https://github.com/kschae/stramlit_first_project',
    visual: 'streamlit',
    tone: 'blue',
  },
  {
    title: 'Streamlit Lab',
    eyebrow: 'Build experiment · 2023',
    description:
      '새로운 데이터 앱 도구의 구조와 배포 흐름을 직접 확인하며 남긴 작은 실험실입니다.',
    tags: ['Python', 'Prototype', 'Open source'],
    repository: 'https://github.com/kschae/Streamlit_Test',
    visual: 'experiment',
    tone: 'violet',
  },
]

export const capabilities = [
  {
    number: '01',
    title: 'Web products',
    text: '브라우저에서 바로 쓰이는 명확하고 반응형인 경험을 만듭니다.',
    skills: ['HTML / CSS', 'JavaScript', 'React'],
  },
  {
    number: '02',
    title: 'Data to interface',
    text: '데이터와 로직을 사용자가 이해하기 쉬운 화면으로 연결합니다.',
    skills: ['Python', 'Streamlit', 'Supabase'],
  },
  {
    number: '03',
    title: 'Ship & learn',
    text: '작게 시작하고 직접 배포하며 실제 피드백으로 다음 버전을 만듭니다.',
    skills: ['Git', 'GitHub', 'Vercel'],
  },
]
