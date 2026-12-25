import { useState, type ReactNode, type MouseEvent } from 'react'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Download,
  FolderOpen,
  Layers3,
  Menu,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

const APK_URL =
  'https://github.com/developerDcreations/Cardify-Website/releases/download/v1.0.0/app-release.apk'

type Feature = {
  icon: typeof BookOpen
  number: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: FolderOpen,
    number: '01',
    title: 'Organise your knowledge',
    description:
      'Create collections and nested folders to keep subjects, topics and flashcards neatly arranged.',
  },
  {
    icon: Layers3,
    number: '02',
    title: 'Build rich flashcards',
    description:
      'Create front-and-back cards with text or images, and keep the information you need close at hand.',
  },
  {
    icon: BookOpen,
    number: '03',
    title: 'Study with a flip',
    description:
      'Focus on one card at a time, reveal the answer and mark cards as remembered when you are ready.',
  },
  {
    icon: Brain,
    number: '04',
    title: 'Test your recall',
    description:
      'Choose a folder and test length, answer without repetition, and review your score afterwards.',
  },
  {
    icon: RotateCcw,
    number: '05',
    title: 'Revise what needs work',
    description:
      'Smart Revision brings unremembered cards together from a folder and its descendant folders.',
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: 'Keep a local backup',
    description:
      'Create and restore backups on your phone, with manual and periodic automatic backup options.',
  },
]

const screenshots = [
  {
    src: '/Cardify-Website/screenshots/dashboard.jpg',
    title: 'Your learning dashboard',
    detail: 'Collections, search and study shortcuts',
  },
  {
    src: '/Cardify-Website/screenshots/folder-view.jpg',
    title: 'Structured folders',
    detail: 'Track remembered cards and progress',
  },
  {
    src: '/Cardify-Website/screenshots/create-flashcard.jpg',
    title: 'Create your cards',
    detail: 'Text and image-based content',
  },
  {
    src: '/Cardify-Website/screenshots/study-mode.jpg',
    title: 'Study Mode',
    detail: 'Flip a card to reveal its answer',
  },
  {
    src: '/Cardify-Website/screenshots/test-mode.jpg',
    title: 'Test Mode',
    detail: 'Practise recall and see your score',
  },
  {
    src: '/Cardify-Website/screenshots/local-backup.jpg',
    title: 'Local backup',
    detail: 'Save and restore your learning data',
  },
  {
    src: '/Cardify-Website/screenshots/themes.jpg',
    title: 'Choose your theme',
    detail: 'Four themes to suit your preference',
  },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault()
    closeMenu()
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link
          className="brand"
          to="/"
          onClick={closeMenu}
          aria-label="Cardify home"
        >
          <span className="brand-mark">C</span>
          <span>
            CARDIFY<span className="brand-period">.</span>
            <small>COLLECT. FLIP. RECALL.</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/features" onClick={closeMenu}>Features</Link>
          <a href="#showcase" onClick={(event) => scrollToSection(event, 'showcase')}>
            App preview
          </a>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
          <Link className="nav-cta" to="/download" onClick={closeMenu}>
            Get Cardify <ArrowRight size={15} />
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> YOUR PERSONAL LEARNING COMPANION
            </div>

            <h1>
              Your Knowledge,
              <br />
              <em>One Card at a Time.</em>
            </h1>

            <p className="hero-description">
              Collect what matters. Flip through your ideas. Recall with
              confidence. Cardify gives your learning a simple place to grow.
            </p>

            <div className="hero-actions">
              <a
                className="button button-gold"
                href="#features"
                onClick={(event) => scrollToSection(event, 'features')}
              >
                Explore features <ArrowRight size={17} />
              </a>

              <a
                className="text-link"
                href="#showcase"
                onClick={(event) => scrollToSection(event, 'showcase')}
              >
                See the app <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <CheckCircle2 size={16} />
              Core learning features are free to use
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Preview of the Cardify Android app"
          >
            <div className="visual-glow" />
            <div className="visual-label">MADE FOR YOUR NEXT BIG IDEA</div>

            <div className="phone-frame phone-back">
              <img
                src="/Cardify-Website/screenshots/study-mode.jpg"
                alt="Cardify Study Mode showing a flashcard"
              />
            </div>

            <div className="phone-frame phone-front">
              <img
                src="/Cardify-Website/screenshots/dashboard.jpg"
                alt="Cardify home dashboard with collections and study tools"
              />
            </div>

            <div className="floating-tag">
              <Sparkles size={15} /> Learn at your pace
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Cardify highlights">
          <div><Layers3 /><span>Organised collections</span></div>
          <div><BookOpen /><span>Text & image cards</span></div>
          <div><Brain /><span>Study & test modes</span></div>
          <div><ShieldCheck /><span>Local backups</span></div>
        </section>

        <section className="section-wrap features-section" id="features">
          <div className="section-heading">
            <div className="eyebrow">A CLEARER WAY TO REVISE</div>
            <h2>
              Small cards.
              <br />
              <em>Big learning potential.</em>
            </h2>
            <p>
              Everything in Cardify is designed to help you collect, practise
              and revisit what you want to remember.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-top">
                    <span>{feature.number}</span>
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <div className="feature-rule" />
                </article>
              )
            })}
          </div>
        </section>

        <section className="showcase-section" id="showcase">
          <div className="section-wrap">
            <div className="showcase-heading">
              <div>
                <div className="eyebrow">A LOOK INSIDE CARDIFY</div>
                <h2>
                  Your learning,
                  <br />
                  <em>beautifully organised.</em>
                </h2>
              </div>

              <p>
                These are real screens from the Cardify Android app. Explore
                the tools and workflows as they appear in the app.
              </p>
            </div>

            <div className="screens-grid">
              {screenshots.map((shot, index) => (
                <article
                  className={`screen-card screen-card-${index + 1}`}
                  key={shot.src}
                >
                  <div className="screen-image-wrap">
                    <img
                      src={shot.src}
                      alt={`${shot.title} screen from the Cardify Android app`}
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                  </div>

                  <div className="screen-caption">
                    <div>
                      <h3>{shot.title}</h3>
                      <p>{shot.detail}</p>
                    </div>
                    <span>0{index + 1}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="themes-section section-wrap">
          <div className="themes-copy">
            <div className="eyebrow">MAKE IT YOURS</div>
            <h2>
              A study space
              <br />
              <em>that feels like you.</em>
            </h2>

            <p>
              Choose from four built-in themes: Classic Gold, Midnight Black,
              Pure White and Ivory Elegance. Switch the look to match your
              preference.
            </p>

            <div className="theme-list">
              <span><i className="swatch swatch-gold" /> Classic Gold</span>
              <span><i className="swatch swatch-black" /> Midnight Black</span>
              <span><i className="swatch swatch-white" /> Pure White</span>
              <span><i className="swatch swatch-ivory" /> Ivory Elegance</span>
            </div>
          </div>

          <div className="themes-image">
            <img
              src="/Cardify-Website/screenshots/themes.jpg"
              alt="Cardify theme selection showing four available themes"
              loading="lazy"
            />
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-inner">
            <div className="about-symbol">C<span>.</span></div>

            <div>
              <div className="eyebrow">THE IDEA BEHIND CARDIFY</div>
              <h2>
                Make room for
                <br />
                <em>what you want to remember.</em>
              </h2>

              <p>
                Cardify is a flashcard-based learning companion created to
                make personal revision more organised and approachable. Build
                your own collections, practise at your pace and keep your
                learning close.
              </p>

              <div className="signature">Collect. Flip. Recall.</div>
            </div>
          </div>
        </section>

        <section className="download-section section-wrap" id="download">
          <div className="download-panel">
            <div className="download-orbit">
              <Download size={28} />
            </div>

            <div className="eyebrow">
              YOUR NEXT STUDY SESSION STARTS HERE
            </div>

            <h2>
              Ready to make
              <br />
              <em>knowledge stick?</em>
            </h2>

            <p>
              Start organising your knowledge and make every study session
              count with Cardify.
            </p>

            <a className="nav-cta" href={APK_URL}>
              <Download size={17} /> Download Cardify APK
            </a>

            <small>Release v1.0.0 · Android · 6.24 MB · Free</small>
            <small>No subscriptions or payments required.</small>
          </div>
        </section>

        <section className="closing-strip" id="contact">
          <div className="section-wrap closing-inner">
            <div>
              <div className="eyebrow">CARDIFY</div>
              <h2>
                Your Knowledge, <em>One Card at a Time.</em>
              </h2>
            </div>

            <a
              className="back-top"
              href="#home"
              onClick={(event) => scrollToSection(event, 'home')}
            >
              Back to top ↑
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <Link className="footer-brand" to="/">
            CARDIFY<span>.</span>
          </Link>
          <p>Collect. Flip. Recall.</p>

          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
          </div>

          <span>© {new Date().getFullYear()} Cardify. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

const pageFeatures = [
  [
    'Organised collections',
    'Create collections and nested folders to organise subjects, topics and cards.',
  ],
  [
    'Text and image flashcards',
    'Build cards with text or images, with editing tools designed for focused note-making.',
  ],
  [
    'Study Mode',
    'Reveal the back of each card with a flip and mark cards as remembered as you study.',
  ],
  [
    'Test Mode',
    'Choose a folder and test length, practise without repeating questions, and review your result.',
  ],
  [
    'Smart Revision',
    'Bring unremembered cards together from a folder and its descendant folders for another pass.',
  ],
  [
    'Local backup and restore',
    'Create backups on your device and restore them when needed.',
  ],
  [
    'Four visual themes',
    'Choose Classic Gold, Midnight Black, Pure White or Ivory Elegance.',
  ],
  [
    'Study history and starred cards',
    'Revisit previous test records and keep important cards easy to find.',
  ],
]

function PageFrame({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: ReactNode
  children: ReactNode
}) {
  const location = useLocation()

  return (
    <div className="site-shell inner-page">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Cardify home">
          <span className="brand-mark">C</span>
          <span>
            CARDIFY<span className="brand-period">.</span>
            <small>COLLECT. FLIP. RECALL.</small>
          </span>
        </Link>

        <nav className="page-nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <Link
            to="/features"
            className={location.pathname === '/features' ? 'active' : ''}
          >
            Features
          </Link>
          <Link
            to="/about"
            className={location.pathname === '/about' ? 'active' : ''}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={location.pathname === '/contact' ? 'active' : ''}
          >
            Contact
          </Link>
          <Link className="nav-cta" to="/download">
            Get Cardify <ArrowRight size={15} />
          </Link>
        </nav>
      </header>

      <main>
        <section className="inner-hero section-wrap">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
        </section>

        <div className="inner-content section-wrap">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <Link className="footer-brand" to="/">
            CARDIFY<span>.</span>
          </Link>
          <p>Collect. Flip. Recall.</p>

          <div className="footer-links">
            <Link to="/features">Features</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
          </div>

          <span>© {new Date().getFullYear()} Cardify. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

function FeaturesPage() {
  return (
    <PageFrame
      eyebrow="MADE FOR ACTIVE RECALL"
      title={<>Tools for a more <em>thoughtful study routine.</em></>}
    >
      <p className="page-lead">
        Cardify brings together the tools to organise your material, practise
        recall and return to the cards that need more attention.
      </p>

      <div className="inner-feature-grid">
        {pageFeatures.map(([title, description], index) => (
          <article className="inner-feature" key={title}>
            <span>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="page-image-row">
        <img
          src="/Cardify-Website/screenshots/study-mode.jpg"
          alt="Cardify Study Mode"
        />

        <div>
          <div className="eyebrow">SEE IT IN ACTION</div>
          <h2>
            Study one card
            <br />
            <em>at a time.</em>
          </h2>
          <p>
            Use the familiar card-flip flow to focus on a prompt, reveal its
            answer and decide whether you have remembered it.
          </p>
        </div>
      </div>
    </PageFrame>
  )
}

function AboutPage() {
  return (
    <PageFrame
      eyebrow="THE IDEA BEHIND CARDIFY"
      title={<>Make room for <em>what you want to remember.</em></>}
    >
      <div className="prose-panel">
        <p className="page-lead">
          Cardify is a flashcard-based learning companion created to make
          personal revision more organised and approachable.
        </p>

        <p>
          It gives learners a place to build their own collections, arrange
          material in folders, study with flashcards and practise recall
          through tests and Smart Revision.
        </p>

        <p>
          The aim is simple: make it easier to collect useful knowledge and
          return to it when it matters.
        </p>

        <div className="signature">Collect. Flip. Recall.</div>
      </div>

      <div className="about-photo">
        <img
          src="/Cardify-Website/screenshots/dashboard.jpg"
          alt="Cardify app dashboard"
        />
      </div>
    </PageFrame>
  )
}

function ContactPage() {
  return (
    <PageFrame
      eyebrow="GET IN TOUCH"
      title={<>We'd love to <em>hear from you.</em></>}
    >
      <div className="prose-panel">
        <p className="page-lead">
          Have feedback, found an issue or want to share an idea for Cardify?
        </p>

        <p>
          We are preparing the official contact channel for the public release.
          The correct contact details will be published here before launch.
        </p>

        <p className="muted-note">
          Please check back when the first public release is announced.
        </p>
      </div>
    </PageFrame>
  )
}

function DownloadPage() {
  return (
    <PageFrame
      eyebrow="GET STARTED WITH CARDIFY"
      title={<>Your next study session <em>starts here.</em></>}
    >
      <div className="download-panel inner-download">
        <div className="download-orbit">
          <Download size={28} />
        </div>

        <div className="eyebrow">ANDROID APP</div>

        <h2>
          Meet your new
          <br />
          <em>study companion.</em>
        </h2>

        <p>
          Download Cardify and organise your knowledge, create flashcards,
          study and test yourself.
        </p>

        <a className="nav-cta" href={APK_URL}>
          <Download size={17} /> Download APK
        </a>

        <small>Release v1.0.0 · Android · 6.24 MB · Free</small>
        <small>No subscriptions or payments required.</small>
      </div>
    </PageFrame>
  )
}

function PrivacyPage() {
  return (
    <PageFrame
      eyebrow="PRIVACY INFORMATION"
      title={<>Your learning deserves <em>clear privacy details.</em></>}
    >
      <div className="prose-panel privacy-copy">
        <p className="page-lead">
          This page is a pre-release privacy information draft. It must be
          reviewed against the final Android app build and its distribution
          setup before public launch.
        </p>

        <h2>Information handled by the app</h2>
        <p>
          Cardify includes local flashcard, folder, study and test features,
          along with local backup and restore functionality. The exact
          information stored, any diagnostics, permissions, network activity
          and any third-party services must be confirmed from the final app
          implementation before this policy is treated as complete.
        </p>

        <h2>Backups</h2>
        <p>
          The app provides local backup and restore features. A backup file
          may contain learning content and related app data. Keep backup files
          in a location you trust and share them only with people you intend
          to.
        </p>

        <h2>Changes and contact</h2>
        <p>
          This draft will be updated with the app's verified data practices,
          developer contact details and effective date before release. Do not
          rely on this draft as the final privacy policy.
        </p>

        <p className="muted-note">
          Last reviewed: pre-release draft · Effective date: to be added
          before launch
        </p>
      </div>
    </PageFrame>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  )
}

export default App