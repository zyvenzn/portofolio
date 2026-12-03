import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Blocks, Code2, Github, Gamepad2,
  Menu, Music2, Palette, X, ChartNoAxesCombined, ExternalLink, Cpu
} from 'lucide-react'

const socials = [
  { name: 'GitHub', href: 'https://github.com/zyvenzn', icon: Github, label: 'github.com/zyvenzn' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@zyvengm', icon: Music2, label: '@zyvengm' },
  { name: 'X', href: 'https://x.com/Zyvengm', icon: X, label: '@Zyvengm' },
]

const disciplines = [
  { name: 'Web Development', detail: 'Interfaces, frontend systems and product experiences', icon: Code2 },
  { name: 'UI / UX Design', detail: 'Visual systems, interaction and usability', icon: Palette },
  { name: 'AI Experiments', detail: 'Prototypes and AI-powered workflows', icon: Cpu },
  { name: 'Web3 & Blockchain', detail: 'On-chain products and trading concepts', icon: Blocks },
  { name: 'Trading Systems', detail: 'Market mechanics and simulation tools', icon: ChartNoAxesCombined },
  { name: 'Game Concepts', detail: 'Interactive systems and playful experiences', icon: Gamepad2 },
]

const projects = [
  {
    number: '01',
    name: 'APEX',
    category: 'TRADING SIMULATION',
    description: 'A personal trading simulator exploring market mechanics, order flow, portfolio logic and a more believable trading experience.',
    status: 'IN DEVELOPMENT',
    stack: ['JavaScript', 'Market simulation', 'Trading UI'],
    image: '/project-terminal.svg',
    href: 'https://github.com/zyvenzn/APEX',
    action: 'View repository',
  },
  {
    number: '02',
    name: 'AETHER.AI',
    category: 'AI APPLICATION',
    description: 'An AI chat product experiment focused on a clean conversation interface, model selection and streaming responses.',
    status: 'EXPERIMENTAL',
    stack: ['Next.js', 'React', 'AI API'],
    image: '/project-nexus.svg',
    href: 'https://github.com/zyvenzn/aether-ai-',
    action: 'View repository',
  },
  {
    number: '03',
    name: 'MEMEVERSE',
    category: 'WEB3 GAME CONCEPT',
    description: 'A meme-culture trading game prototype inspired by token launch and market-trading interfaces. This is a demo, not a production game.',
    status: 'DEMO',
    stack: ['Web3 concept', 'Trading interface', 'Prototype'],
    image: '/project-memeverse.svg',
    href: 'https://memeverse-pied.vercel.app/',
    action: 'Open demo',
  },
]

const experiments = [
  { name: 'Creative direction', note: 'Visual storytelling and digital identity' },
  { name: 'Product prototyping', note: 'Turning rough ideas into working interfaces' },
  { name: 'Learning in public', note: 'Documenting experiments and iteration' },
]

const affiliates = [
  { name: 'Pump.fun', href: 'https://pump.fun/u/Zyvenn', logo: 'https://cdn.jsdelivr.net/npm/solana-icons@latest/svg/platforms/pumpfun.svg', caption: 'Token discovery' },
  { name: 'FOMO', href: 'https://fomo.family/r/Zyvengm', logo: '/fomo-app-logo.svg', caption: 'Meme token discovery' },
  { name: 'Axiom', href: 'https://axiom.trade/@zyven', logo: 'https://cdn.jsdelivr.net/npm/solana-icons@latest/svg/platforms/axiom.svg', caption: 'Trading platform' },
  { name: 'GMGN', href: 'https://gmgn.ai/r/W3HH77cw', logo: '/gmgn-app-logo.svg', caption: 'On-chain analytics' },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="site-shell" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="ZYVENGM home">
          <span className="wordmark-symbol">Z.</span>
          <span className="wordmark-name">ZYVENGM</span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {[['Work', '#work'], ['About', '#about'], ['Approach', '#approach'], ['Contact', '#contact']].map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="availability-dot" /> INDEPENDENT CREATOR · DIGITAL BUILDER
          </motion.div>
          <motion.h1 id="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08 }}>
            Ideas into<br /><em>digital reality.</em>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            I’m ZyvenGM — an independent creator exploring the intersection of technology, design, AI and Web3.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.3 }}>
            <a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16} /></a>
            <a className="text-link" href="https://github.com/zyvenzn" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a>
          </motion.div>
        </div>

        <motion.div className="hero-artwork" initial={{ opacity: 0, scale: 0.92, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: 0.12, ease: 'easeOut' }} aria-hidden="true">
          <div className="artwork-halo" />
          <div className="artwork-monogram">Z</div>
          <div className="artwork-ring artwork-ring-a" />
          <div className="artwork-ring artwork-ring-b" />
          <div className="artwork-cross">✳</div>
        </motion.div>

        <div className="hero-foot">
          <span>PORTFOLIO / 2026</span>
          <span>BUILDING THROUGH CURIOSITY</span>
          <a href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        </div>
      </section>

      <section className="intro-strip" aria-label="Introduction">
        <span>DESIGN MINDFUL</span><i />
        <span>TECHNOLOGY CURIOUS</span><i />
        <span>ALWAYS EXPERIMENTING</span>
      </section>

      <section className="work-section section-pad" id="work">
        <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2>Things I’m <em>building.</em></h2>
          </div>
          <p>A selection of personal projects, prototypes and experiments. Each one is a work in progress, built to learn by doing.</p>
        </motion.div>

        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article className="project-row" key={project.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} transition={{ delay: index * 0.06 }}>
              <div className="project-visual">
                <span className="project-index">{project.number} / 03</span>
                <img src={project.image} alt={project.name + ' project visual'} loading="lazy" />
                <span className="visual-corner" aria-hidden="true">↗</span>
              </div>
              <div className="project-info">
                <div className="project-kicker"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.action} <ArrowUpRight size={16} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <motion.div className="about-visual" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <img src="/profile-portrait.svg" alt="Abstract ZYVENGM profile artwork" loading="lazy" />
          <span className="about-visual-caption">CURIOUS BY NATURE / BUILDER BY PRACTICE</span>
        </motion.div>
        <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <span className="eyebrow">02 / A LITTLE ABOUT ME</span>
          <h2>Not tied to one lane.<br /><em>Driven to create.</em></h2>
          <p>I’m an independent creator learning through the process of making things. My interests move between frontend development, interface design, AI products, blockchain and interactive systems.</p>
          <p>I value thoughtful details, useful experiences and the process of turning an early idea into something people can actually explore.</p>
          <a className="text-link" href="#approach">How I approach projects <ArrowRight size={15} /></a>
        </motion.div>
      </section>

      <section className="expertise-section section-pad" id="approach">
        <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <div>
            <span className="eyebrow">03 / AREAS OF EXPLORATION</span>
            <h2>Curiosity is the <em>toolkit.</em></h2>
          </div>
          <p>Not a list of claimed mastery. These are the disciplines I actively explore, practice and build with.</p>
        </motion.div>
        <div className="discipline-grid">
          {disciplines.map(({ name, detail, icon: Icon }, index) => (
            <motion.div className="discipline-item" key={name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.04 }}>
              <span className="discipline-icon"><Icon size={19} strokeWidth={1.5} /></span>
              <div><h3>{name}</h3><p>{detail}</p></div>
              <span className="discipline-arrow">↗</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="approach-section section-pad">
        <div className="approach-heading">
          <span className="eyebrow">04 / HOW I WORK</span>
          <h2>Make. Learn.<br /><em>Make it better.</em></h2>
        </div>
        <div className="approach-list">
          {experiments.map((item, index) => (
            <div className="approach-item" key={item.name}>
              <span>0{index + 1}</span>
              <div><h3>{item.name}</h3><p>{item.note}</p></div>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>

      <section className="network-section section-pad" id="network">
        <div className="network-heading">
          <span className="eyebrow">05 / PLATFORMS & TOOLS</span>
          <h2>Part of my <em>workflow.</em></h2>
          <p>Platforms I explore around the Web3 and trading ecosystem. Some links may be referral links.</p>
        </div>
        <div className="network-grid">
          {affiliates.map(({ name, href, logo, caption }) => (
            <a className="network-item" key={name} href={href} target="_blank" rel="noopener noreferrer sponsored">
              <img src={logo} alt="" loading="lazy" />
              <span><strong>{name}</strong><small>{caption}</small></span>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>
      </section>

      <footer className="contact-section section-pad" id="contact">
        <div className="contact-main">
          <span className="eyebrow">06 / GET IN TOUCH</span>
          <h2>Have an idea?<br /><em>Let’s make it real.</em></h2>
          <a className="button button-primary" href="https://x.com/Zyvengm" target="_blank" rel="noreferrer">Message me on X <ArrowUpRight size={16} /></a>
          <span className="contact-note">For collaborations, questions or just a good conversation.</span>
        </div>
        <div className="contact-side">
          <span className="eyebrow">FIND ME ELSEWHERE</span>
          {socials.map(({ name, href, icon: Icon, label }) => (
            <a className="social-row" key={name} href={href} target="_blank" rel="noreferrer">
              <span className="social-icon"><Icon size={17} /></span><span>{label}</span><ArrowUpRight size={15} />
            </a>
          ))}
        </div>
        <div className="footer-bottom">
          <a className="wordmark" href="#top"><span className="wordmark-symbol">Z.</span><span className="wordmark-name">ZYVENGM</span></a>
          <span>INDEPENDENTLY BUILT · CONTINUOUSLY EVOLVING</span>
          <a href="#top">BACK TO TOP ↑</a>
          <small>© {new Date().getFullYear()} ZYVENGM. ALL RIGHTS RESERVED.</small>
        </div>
      </footer>
    </main>
  )
}

export default App
