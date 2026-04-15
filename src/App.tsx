import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { Button } from '@/components/ui/button'

type GitHubRepo = {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  updated_at: string
}

const videoUrl =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Reach Us' },
]

function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col">
        <header className="relative z-10 flex flex-row items-center justify-between px-4 py-6 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-xl text-foreground md:hidden"
            >
              ⋮
            </button>
            <NavLink
              to="/"
              className="text-3xl tracking-tight text-foreground"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Velorah<sup className="text-xs">®</sup>
            </NavLink>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Button
            asChild
            className="liquid-glass rounded-full px-4 py-2 text-xs text-foreground hover:scale-[1.03] sm:px-6 sm:py-2.5 sm:text-sm"
          >
            <a href="https://github.com/saud-26" target="_blank" rel="noreferrer">
              GitHub Profile
            </a>
          </Button>
        </header>

        {mobileMenuOpen && (
          <div className="relative z-10 px-4 pb-2 md:hidden">
            <nav className="liquid-glass flex flex-col rounded-2xl p-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}

        {children}
      </div>
    </main>
  )
}

function HomePage() {
  return (
    <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-40 pt-32 py-[90px] text-center">
      <h1 className="cinematic-heading animate-fade-rise max-w-7xl text-5xl leading-[0.95] tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl">
        Where <em className="not-italic text-muted-foreground">dreams</em> rise{' '}
        <em className="not-italic text-muted-foreground">through the silence.</em>
      </h1>

      <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        I&apos;m a Full Stack Developer and Hardware IoT Developer building bold, focused,
        and immersive digital products with software + real-world electronics.
      </p>

      <Button
        asChild
        className="liquid-glass animate-fade-rise-delay-2 mt-12 cursor-pointer rounded-full px-14 py-5 text-base text-foreground hover:scale-[1.03]"
      >
        <NavLink to="/projects">View Projects</NavLink>
      </Button>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="relative z-10 flex flex-1 items-center px-6 py-24">
      <div className="liquid-glass mx-auto w-full max-w-4xl rounded-3xl p-8 md:p-12">
        <h2 className="cinematic-heading text-4xl text-foreground md:text-6xl">About Me</h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          I am a Software Full Stack Developer and Hardware IoT Developer working with ESP32,
          Arduino, and Raspberry Pi to create connected systems, smart automation, and practical
          products that bridge software and hardware.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          College: Reena Mehta College of Arts, Commerce, Science &amp; Management Studies.
        </p>
      </div>
    </section>
  )
}

function SkillsPage() {
  const skills = useMemo(
    () => [
      'Full Stack Web Development',
      'React + TypeScript + Vite',
      'Node.js APIs',
      'Database Integration',
      'IoT Prototyping',
      'ESP32 Development',
      'Arduino Systems',
      'Raspberry Pi Projects',
      'Hardware-Software Integration',
    ],
    [],
  )

  return (
    <section className="relative z-10 flex flex-1 items-center px-6 py-24">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="cinematic-heading text-center text-4xl text-foreground md:text-6xl">
          Skills & Expertise
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill}
              className="liquid-glass rounded-2xl px-5 py-4 text-sm text-foreground md:text-base"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepos() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(
          'https://api.github.com/users/saud-26/repos?per_page=100&sort=updated',
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(`GitHub request failed: ${response.status}`)
        }
        const data = (await response.json()) as GitHubRepo[]
        setRepos(data)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError('Unable to load projects right now.')
      } finally {
        setLoading(false)
      }
    }

    void loadRepos()
    return () => controller.abort()
  }, [])

  return (
    <section className="relative z-10 flex flex-1 px-6 py-24">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="cinematic-heading text-center text-4xl text-foreground md:text-6xl">
          Projects
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
          Live repository feed from github.com/saud-26
        </p>

        {loading ? (
          <p className="mt-10 text-center text-muted-foreground">Loading projects...</p>
        ) : error ? (
          <p className="mt-10 text-center text-red-300">{error}</p>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="liquid-glass rounded-2xl p-5 transition-transform hover:scale-[1.02]"
              >
                <h3 className="text-lg text-foreground">{repo.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                  {repo.description || 'No description added yet.'}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {repo.language || 'N/A'} • ⭐ {repo.stargazers_count} • Updated{' '}
                  {new Date(repo.updated_at).toLocaleDateString()}
                </p>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="relative z-10 flex flex-1 items-center px-6 py-24">
      <div className="liquid-glass mx-auto w-full max-w-4xl rounded-3xl p-8 text-center md:p-12">
        <h2 className="cinematic-heading text-4xl text-foreground md:text-6xl">Reach Us</h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Let&apos;s build software platforms, IoT products, and 3D web experiences together.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 text-base text-foreground md:text-lg">
          <a href="mailto:khansaod@rmc.edu.in" className="hover:text-muted-foreground">
            khansaod@rmc.edu.in
          </a>
          <a href="https://wa.me/919969429374" target="_blank" rel="noreferrer" className="hover:text-muted-foreground">
            +91 9969429374 (WhatsApp)
          </a>
          <a href="https://github.com/saud-26" target="_blank" rel="noreferrer" className="hover:text-muted-foreground">
            github.com/saud-26
          </a>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  )
}

export default App
