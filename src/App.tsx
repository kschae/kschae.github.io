import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Github,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react'
import { capabilities, projects, type Project } from './data'

type Theme = 'dark' | 'light'

type GitHubProfile = {
  public_repos: number
  created_at: string
}

const GITHUB_URL = 'https://github.com/kschae'

function ProjectVisual({ visual }: Pick<Project, 'visual'>) {
  if (visual === 'diary') {
    return (
      <div className="visual-diary" aria-hidden="true">
        <div className="diary-sidebar">
          <span className="mini-leaf">✦</span>
          <span />
          <span />
          <span />
        </div>
        <div className="diary-sheet">
          <div className="diary-date">AUG · 10</div>
          <strong>오늘, 고마웠던 순간</strong>
          <div className="diary-line"><i>01</i><span /></div>
          <div className="diary-line"><i>02</i><span /></div>
          <div className="diary-line"><i>03</i><span /></div>
          <div className="mood-row"><b>☺</b><b>☼</b><b>♡</b></div>
        </div>
      </div>
    )
  }

  if (visual === 'calculator') {
    return (
      <div className="visual-calculator" aria-hidden="true">
        <div className="calc-caption">make it simple.</div>
        <div className="calculator">
          <div className="calc-screen"><small>2,048 × 1.5</small><strong>3,072</strong></div>
          <div className="calc-keys">
            {['C', '÷', '×', '7', '8', '9', '4', '5', '6', '1', '2', '='].map((key) => (
              <i key={key} className={key === '=' ? 'equal' : ''}>{key}</i>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (visual === 'streamlit') {
    return (
      <div className="visual-data" aria-hidden="true">
        <div className="data-head"><span>Live dataset</span><b>● synced</b></div>
        <div className="data-metric"><small>TOTAL SIGNAL</small><strong>84.2<em>%</em></strong></div>
        <div className="data-chart">
          {[42, 66, 52, 78, 68, 91, 73, 96].map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="visual-experiment" aria-hidden="true">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="experiment-core"><Code2 size={32} /><span>01</span></div>
      <code>prototype.run()</code>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card tone-${project.tone} reveal`} style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}>
      <a
        className="project-visual-link"
        href={project.live ?? project.repository}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} ${project.live ? '라이브 사이트' : 'GitHub 저장소'} 열기`}
      >
        <ProjectVisual visual={project.visual} />
        <span className="visual-open"><ArrowUpRight size={18} /></span>
      </a>
      <div className="project-content">
        <div className="project-heading">
          <div>
            <span className="project-eyebrow">{project.eyebrow}</span>
            <h3>{project.title}</h3>
          </div>
          <span className="project-index">0{index + 1}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="tag-list">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="project-links">
            <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
              <Github size={17} /> Code
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer">
                Live <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('kschae-theme') as Theme) || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [now, setNow] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kschae-theme', theme)
  }, [theme])

  useEffect(() => {
    fetch('https://api.github.com/users/kschae')
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: GitHubProfile) => setProfile(data))
      .catch(() => setProfile(null))
  }, [])

  useEffect(() => {
    const updateClock = () => {
      setNow(new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    updateClock()
    const timer = window.setInterval(updateClock, 30_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointer)
  }, [])

  const yearsOnGitHub = useMemo(() => {
    const created = profile?.created_at ? new Date(profile.created_at).getFullYear() : 2017
    return new Date().getFullYear() - created
  }, [profile])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <div className="cursor-glow" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="kschae 홈">
          <span className="brand-mark">K<span>.</span></span>
          <span className="brand-name">kschae<em>/dev</em></span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="주요 탐색">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="mobile-github" href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
            GitHub <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="github-button" href={GITHUB_URL} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="메뉴 열기"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <div className="availability reveal is-visible">
              <span className="availability-dot" />
              BUILDING IN PUBLIC
            </div>
            <h1 className="reveal is-visible">
              작은 아이디어를<br />
              <span className="hero-highlight"><span>쓸모 있는</span>{' '}<span>제품으로.</span></span>
            </h1>
            <p className="hero-description reveal is-visible">
              안녕하세요, <strong>kschae</strong>입니다. 웹과 데이터 사이에서<br className="desktop-only" />
              단순하고 오래 쓰이는 디지털 경험을 만듭니다.
            </p>
            <div className="hero-actions reveal is-visible">
              <a className="primary-button" href="#work">
                프로젝트 보기 <ArrowDown size={17} />
              </a>
              <a className="text-button" href={GITHUB_URL} target="_blank" rel="noreferrer">
                github.com/kschae <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-console reveal is-visible">
            <div className="console-topbar">
              <div className="traffic-lights"><i /><i /><i /></div>
              <span>kschae — zsh — 80×24</span>
              <Zap size={14} />
            </div>
            <div className="console-body">
              <div className="console-avatar-row">
                <div className="avatar-frame">
                  <img src="https://avatars.githubusercontent.com/u/34160121?v=4" alt="kschae GitHub 아바타" />
                  <span><Check size={13} /></span>
                </div>
                <div>
                  <small>CURRENTLY EXPLORING</small>
                  <strong>web × data × ideas</strong>
                </div>
              </div>
              <div className="terminal-lines">
                <p><i>~</i> <b>$</b> whoami</p>
                <p className="terminal-output">kschae — developer & maker</p>
                <p><i>~</i> <b>$</b> cat principles.txt</p>
                <p className="terminal-output">
                  <span>01.</span> keep it useful<br />
                  <span>02.</span> make it clear<br />
                  <span>03.</span> ship, learn, repeat
                </p>
                <p><i>~</i> <b>$</b> status</p>
                <p className="terminal-status"><span /> building the next small thing<span className="caret">▮</span></p>
              </div>
            </div>
            <div className="console-sticker sticker-code">{'{ }'}</div>
            <div className="console-sticker sticker-spark"><Sparkles size={22} /></div>
          </div>

          <div className="hero-stats reveal is-visible">
            <div><strong>{String(profile?.public_repos ?? 5).padStart(2, '0')}</strong><span>public<br />repositories</span></div>
            <div><strong>{yearsOnGitHub}+</strong><span>years<br />on GitHub</span></div>
            <div><strong>02</strong><span>live<br />products</span></div>
            <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></div>
          </div>
        </section>

        <section className="section projects-section" id="work">
          <div className="section-heading reveal">
            <div>
              <span className="section-kicker"><i /> SELECTED WORK</span>
              <h2>만들고, 배포하고,<br /><em>다시 배운 것들.</em></h2>
            </div>
            <p>
              실제 필요에서 출발해 화면과 기능으로 완성한 프로젝트입니다.
              작은 도구도 사용자에게 닿을 때 비로소 의미가 생긴다고 믿습니다.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
          <a className="all-work-link reveal" href={`${GITHUB_URL}?tab=repositories`} target="_blank" rel="noreferrer">
            <span>모든 저장소 보기</span><i /><ArrowUpRight size={20} />
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="about-intro reveal">
            <span className="section-kicker"><i /> WHAT I DO</span>
            <h2>
              코드는 목적지가 아니라,<br />
              <em>더 나은 경험을 만드는 재료.</em>
            </h2>
          </div>

          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <article className="capability reveal" key={capability.number} style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}>
                <span className="capability-number">{capability.number}</span>
                <div className="capability-icon">
                  {index === 0 ? <Code2 /> : index === 1 ? <Database /> : <Zap />}
                </div>
                <div className="capability-copy">
                  <h3>{capability.title}</h3>
                  <p>{capability.text}</p>
                </div>
                <div className="capability-skills">
                  {capability.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section approach-section" id="approach">
          <div className="approach-card reveal">
            <div className="approach-copy">
              <span className="section-kicker light"><i /> HOW I BUILD</span>
              <h2>좋은 제품은<br /><em>작은 질문</em>에서 시작됩니다.</h2>
              <p>
                “누가, 언제, 왜 이걸 쓸까?”를 먼저 생각합니다.
                기술보다 문제를 선명하게 만들고, 가장 작은 형태로 구현한 뒤 실제 화면에서 답을 찾습니다.
              </p>
              <a href="#contact">함께 이야기하기 <ArrowUpRight size={17} /></a>
            </div>
            <ol className="process-list">
              <li><span>01</span><div><strong>Observe</strong><small>필요와 맥락을 발견합니다.</small></div></li>
              <li><span>02</span><div><strong>Shape</strong><small>핵심 흐름을 단순하게 정리합니다.</small></div></li>
              <li><span>03</span><div><strong>Build</strong><small>작동하는 경험으로 구현합니다.</small></div></li>
              <li><span>04</span><div><strong>Learn</strong><small>배포하고 관찰하며 개선합니다.</small></div></li>
            </ol>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orbit orbit-a" aria-hidden="true" />
          <div className="contact-orbit orbit-b" aria-hidden="true" />
          <div className="contact-inner reveal">
            <div className="contact-badge"><span /> OPEN TO GOOD IDEAS</div>
            <h2>다음 아이디어를<br /><em>함께 현실로.</em></h2>
            <p>새로운 프로젝트, 재미있는 실험, 혹은 가벼운 인사도 좋습니다.</p>
            <a className="contact-button" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <Github size={20} /> GitHub에서 만나기 <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">K<span>.</span></span>
          <span className="brand-name">kschae<em>/dev</em></span>
        </a>
        <p>Designed & built with curiosity.</p>
        <div className="footer-meta">
          <span>KST {now || '--:--'}</span>
          <span>© {new Date().getFullYear()} kschae</span>
        </div>
      </footer>
    </>
  )
}

export default App
