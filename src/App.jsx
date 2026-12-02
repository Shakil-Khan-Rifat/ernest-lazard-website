import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './bits/SplitText.jsx'
import BlurText from './bits/BlurText.jsx'
import { CircularText, CountUp, FadeContent, Magnet, ScrollReveal, ScrollVelocity, ShinyText, SpotlightCard } from './bits/misc.jsx'
import { ClickSpark, RotatingText, TiltedCard } from './bits/extra.jsx'
import { DecryptedText, Embers, GlareHover, HangTimer, Squares, Stack, StarBorder, TrueFocus } from './bits/more.jsx'
import { apparel, contact, feed, guides, links, mantras, pillars, services, stats } from './data.js'

const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
const ext = { target: '_blank', rel: 'noreferrer' }

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -72 })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}

/* The Faith & Fitness cross mark */
function Cross({ className = '' }) {
  return (
    <svg className={`cross ${className}`} viewBox="0 0 40 56" aria-hidden="true">
      <path d="M15 0h10v15h15v10H25v31H15V25H0V15h15z" />
    </svg>
  )
}

const icons = {
  dumbbell: (
    <path d="M6 9v6M18 9v6M3 10.5v3M21 10.5v3M6 12h12" />
  ),
  book: (
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M12 7v6M9 10h6" />
  ),
  apple: (
    <path d="M12 7c-1.5-1.2-5-1.5-6.5 1.5S5 16 7.5 19s3.5 1.5 4.5 1.5 2 1.5 4.5-1.5 3.5-8 2-10.5S13.5 5.8 12 7zM12 7c0-2 1-3.5 3-4" />
  ),
  people: (
    <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 11a2.5 2.5 0 1 0 0-5M18 14.5c1.8.8 3 2.8 3 5.5" />
  ),
}
function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="icon" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}

function Social({ name }) {
  const paths = {
    tiktok: 'M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z',
    instagram: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm4.5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.2-1.9a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
    youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z',
    threads: 'M12.2 21c-4.9 0-8.2-3.1-8.2-9s3.3-9 8.2-9c3.6 0 6.2 1.7 7.3 4.8l-2.3.7c-.8-2.2-2.5-3.3-5-3.3-3.4 0-5.6 2.4-5.6 6.8s2.2 6.8 5.6 6.8c2.9 0 4.8-1.5 4.8-3.6 0-1.4-.8-2.3-2-2.8-.3 2.4-1.8 3.7-4 3.7-2 0-3.5-1.2-3.5-3s1.6-3.1 4-3.1c.6 0 1.1 0 1.6.1-.2-1.2-1-1.8-2.3-1.8-1 0-1.8.4-2.3 1.1L7 9.3c.9-1.2 2.3-1.9 4-1.9 2.6 0 4.2 1.6 4.4 4.3 2 .8 3.4 2.4 3.4 4.6 0 3.3-3 4.7-6.6 4.7zm-.6-7.9c-1.2 0-1.8.5-1.8 1.1s.6 1.1 1.5 1.1c1.2 0 1.9-.8 2-2.1-.5-.1-1.1-.1-1.7-.1z',
  }
  return (
    <svg viewBox="0 0 24 24" className="social-icon" aria-hidden="true" fill="currentColor">
      <path d={paths[name]} />
    </svg>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="nav-brand" href="#top" aria-label="Ernest Lazard, back to top">
        <Cross />
        <span>
          E.Lazard
          <small>Faith &amp; Fitness</small>
        </span>
      </a>
      <nav aria-label="Sections">
        <a href="#about">About</a>
        <a href="#coaching">Coaching</a>
        <a href="#train">Train</a>
        <a href="#foundation">Foundation</a>
        <a href="#apparel">Apparel</a>
      </nav>
      <a className="btn btn-red btn-small" href="#contact">
        Train with Ernest
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Squares className="hero-squares" />
      <Embers className="hero-embers" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> Fitness coach · Lafayette, Louisiana
          </p>
          <h1 className="hero-title">
            <SplitText as="span" className="ht-line ht-small" text="The path to" scroll={false} delay={0.15} stagger={0.03} />
            <SplitText as="span" className="ht-line ht-big" text="GREATNESS" scroll={false} delay={0.45} stagger={0.05} />
          </h1>
          <BlurText
            className="hero-lede"
            immediate
            delay={1.2}
            stagger={0.025}
            text="I’m Ernest Lazard: coach, over forty, and living proof that discipline doesn’t retire. I train bodies, minds and spirits, because faith fuels fitness and fitness changes lives."
          />
          <div className="hero-ctas">
            <Magnet strength={6}>
              <StarBorder href="#contact" className="btn-star">
                Start training with Ernest
              </StarBorder>
            </Magnet>
            <a className="btn btn-ghost" href="#foundation">
              Support the Foundation
            </a>
          </div>
          <p className="hero-now">
            Training your <RotatingText texts={['mind', 'body', 'spirit', 'discipline', 'legacy']} />
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img src={img('ernest-hero.jpg')} alt="Ernest Lazard standing outdoors in training gloves, looking down at the camera" fetchPriority="high" />
            <span className="hero-frame-tag">Over 40 · No weak days</span>
          </div>
          <CircularText className="hero-badge" text="FAITH ✚ FITNESS ✚ SERVICE ✚ " duration={22}>
            <Cross className="badge-cross" />
          </CircularText>
          <FadeContent className="hero-note" delay={1.6} y={20}>
            <span className="hn-label">Daily reminder</span>
            <span className="hn-val">Train the body. Feed the soul.</span>
          </FadeContent>
        </div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  )
}

function Mantras() {
  return (
    <div className="mantras" aria-label="Ernest’s mantras">
      <ScrollVelocity items={mantras} baseVelocity={46} separator="✚" />
    </div>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <p className="kicker">
          <span>01</span> About Ernest
        </p>
        <ScrollReveal text="“My mind trained me, then I trained my body. My pain teaches me, and now I am stronger.”" />
        <div className="about-grid">
          <FadeContent className="about-photo">
            <TiltedCard src={img('ernest-coaching.jpg')} alt="Ernest coaching a bootcamp group outside, in a Faith & Fitness cross shirt" caption="Coaching in the park" />
          </FadeContent>
          <div className="about-copy">
            <FadeContent>
              <h2 className="h2">
                A coach who <em>lives</em> the work.
              </h2>
            </FadeContent>
            <FadeContent delay={0.1}>
              <p>
                Ernest Lazard is a fitness coach from Lafayette, Louisiana, and the founder of the E.Lazard Faith and Fitness Foundation. You’ll find him front-squatting in the backyard, knocking out leg raises in a garage-gym shed, flipping tires in the park and coaching clients through every rep on the gym floor.
              </p>
            </FadeContent>
            <FadeContent delay={0.2}>
              <p>
                He’s over forty and trains like he’s just getting started. His message is simple: the same discipline that builds a body builds a life. Strength is earned one rep at a time, and faith is what keeps you coming back on the days you don’t feel like it.
              </p>
            </FadeContent>
            <FadeContent delay={0.3}>
              <TrueFocus words={['Pray', 'Train', 'Fuel', 'Serve', 'Repeat']} className="about-focus" />
            </FadeContent>
          </div>
        </div>

        <ul className="stats" aria-label="Ernest by the numbers">
          {stats.map((s) => (
            <li key={s.label}>
              <CountUp className="stat-num" to={s.to} decimals={s.decimals || 0} suffix={s.suffix || ''} />
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Coaching() {
  return (
    <section className="coaching" id="coaching">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker kicker-light">
            <span>02</span> Coaching
          </p>
          <SplitText className="h2 h2-light" text="Ways to train with Ernest" splitBy="words" stagger={0.08} />
          <BlurText className="section-lede" text="Every plan starts with a conversation. Tell Ernest where you are, and he’ll build the path from there." />
        </div>
        <ul className="services">
          {services.map((s, i) => (
            <FadeContent as="li" key={s.n} delay={(i % 3) * 0.08}>
              <SpotlightCard className="service" color="rgba(200, 16, 46, 0.22)">
                <div className="service-top">
                  <span className="service-n">{s.n}</span>
                  {s.tag && <span className="service-tag">{s.tag}</span>}
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.href ? (
                  <a className="service-link" href={links[s.href]} {...ext}>
                    {s.cta} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <a className="service-link" href="#contact">
                    Ask about this <span aria-hidden="true">→</span>
                  </a>
                )}
              </SpotlightCard>
            </FadeContent>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Feed() {
  return (
    <section className="feed" id="feed">
      <div className="wrap">
        <div className="section-head section-head-row">
          <div>
            <p className="kicker kicker-light">
              <span>03</span> From the feed
            </p>
            <SplitText className="h2 h2-light" text="Real reps. Real people." splitBy="words" stagger={0.08} />
          </div>
          <a className="btn btn-ghost" href={links.tiktok} {...ext}>
            <Social name="tiktok" /> Watch on TikTok
          </a>
        </div>
        <ul className="feed-grid">
          {feed.map((f, i) => (
            <FadeContent as="li" key={f.img} delay={(i % 3) * 0.08} className={`feed-item fi-${i}`}>
              <TiltedCard src={img(f.img)} alt={`TikTok video still: ${f.caption}`} caption={f.views} rotateAmplitude={8} />
              <p className="feed-cap">
                <Cross /> {f.caption}
              </p>
            </FadeContent>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Train() {
  return (
    <section className="train" id="train">
      <div className="wrap train-grid">
        <div className="train-copy">
          <p className="kicker">
            <span>04</span> Train with the coach
          </p>
          <SplitText className="h2" text="Form first. Always." splitBy="words" stagger={0.08} />
          <p className="train-lede">
            Ernest posts free form guides so you can train safely at home or in the gym. Drag through a few of his favorites, then take his 30-second dead hang challenge right here.
          </p>
          <Stack
            items={guides}
            label="form guide"
            nextLabel="Next guide"
            render={(g) => (
              <figure className="guide">
                <img src={img(g.img)} alt={`Faith and Fitness Foundation form guide: ${g.title}. ${g.note}`} draggable="false" />
              </figure>
            )}
          />
        </div>
        <div className="train-timer">
          <div className="timer-card">
            <p className="timer-kicker">The challenge</p>
            <h3 className="timer-title">
              <DecryptedText text="DEAD HANG · 30 SEC" />
            </h3>
            <p className="timer-sub">Grip the bar shoulder-width, arms long, shoulders relaxed. Hit start when your feet leave the ground.</p>
            <HangTimer />
          </div>
        </div>
      </div>
    </section>
  )
}

function Foundation() {
  return (
    <section className="foundation" id="foundation">
      <div className="foundation-hero">
        <img src={img('veterans-back.jpg')} alt="" className="fh-bg" aria-hidden="true" />
        <div className="fh-shade" aria-hidden="true" />
        <div className="wrap fh-inner">
          <p className="kicker kicker-light">
            <span>05</span> The Foundation
          </p>
          <h2 className="fh-title">
            <SplitText as="span" className="fh-line" text="E.Lazard" stagger={0.04} />
            <SplitText as="span" className="fh-line fh-red" text="Faith & Fitness" stagger={0.03} delay={0.2} />
            <SplitText as="span" className="fh-line" text="Foundation" stagger={0.04} delay={0.4} />
          </h2>
          <p className="fh-badge">
            <ShinyText text="A 501(c)(3) non-profit organization · Lafayette, Louisiana" />
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="mission">
          <FadeContent className="mission-copy">
            <p className="mission-lead">
              Our mission is to improve physical and spiritual health through fitness, mentorship, nutrition education and community outreach.
            </p>
            <p>
              The Faith and Fitness Foundation is dedicated to empowering individuals and communities to achieve lifelong wellness by nurturing both physical health and spiritual growth. Through faith-based programs, fitness education, community outreach and compassionate support, we inspire people to strengthen their bodies, renew their minds and deepen their faith.
            </p>
            <div className="mission-ctas">
              <a className="btn btn-red" href="#contact">
                Donate or volunteer
              </a>
              <a className="btn btn-ghost-dark" href={links.foundation} {...ext}>
                Foundation website ↗
              </a>
            </div>
          </FadeContent>
          <ul className="pillars">
            {pillars.map((p, i) => (
              <FadeContent as="li" key={p.title} delay={i * 0.08}>
                <GlareHover className="pillar">
                  <Icon name={p.icon} />
                  <h3>{p.title}</h3>
                  <span>{p.sub}</span>
                </GlareHover>
              </FadeContent>
            ))}
          </ul>
        </div>

        <div className="events">
          <FadeContent className="event-card">
            <p className="event-when">Recently · November 7, 2026</p>
            <h3>Come in Camouflage</h3>
            <p>
              A Veterans Day bootcamp in Acadiana Park and a Feed a Veteran drive. Families trained together, honored local veterans and collected canned goods, water and care-package items. Serving those who served us.
            </p>
            <p className="event-quote">Faith gives us strength. Fitness keeps us ready. Service honors our heroes.</p>
          </FadeContent>
          <div className="mosaic">
            <FadeContent className="m m1">
              <img src={img('veterans-front.jpg')} alt="Six Faith and Fitness bootcamp members in matching cross shirts standing by training tires in Acadiana Park" loading="lazy" />
            </FadeContent>
            <FadeContent className="m m2" delay={0.08}>
              <img src={img('bootcamp-youth.jpg')} alt="A big group of kids, teens and adults after a summer Faith and Fitness bootcamp" loading="lazy" />
            </FadeContent>
            <FadeContent className="m m3" delay={0.16}>
              <img src={img('tire-flip.jpg')} alt="Two women flipping tractor tires across the grass in the park" loading="lazy" />
            </FadeContent>
            <FadeContent className="m m4" delay={0.24}>
              <img src={img('bootcamp-crew.jpg')} alt="Bootcamp members of all ages lined up beneath a big oak tree" loading="lazy" />
            </FadeContent>
            <FadeContent className="m m5" delay={0.32}>
              <img src={img('community-museum.jpg')} alt="Ernest at a local museum exhibit honoring veterans" loading="lazy" />
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  )
}

function Scripture() {
  return (
    <section className="scripture" aria-label="Scripture">
      <Embers className="scripture-embers" count={40} />
      <div className="wrap scripture-inner">
        <Cross className="scripture-cross" />
        <BlurText
          as="blockquote"
          className="scripture-text"
          text="“For bodily exercise profiteth little: but godliness is profitable unto all things.”"
          stagger={0.05}
        />
        <p className="scripture-ref">1 Timothy 4:8</p>
      </div>
    </section>
  )
}

function Apparel() {
  return (
    <section className="apparel" id="apparel">
      <div className="wrap">
        <div className="apparel-grid">
          <div className="apparel-photo">
            <TiltedCard src={img('apparel-sleeveless.jpg')} alt="Three young athletes in red, grey and black Faith and Fitness sleeveless hoodies in a park" caption="F&F Sleeveless Hoodie · $26" rotateAmplitude={6} />
          </div>
          <div className="apparel-copy">
            <p className="kicker">
              <span>06</span> Apparel
            </p>
            <SplitText className="h2" text="Wear the mission." splitBy="words" stagger={0.08} />
            <p>
              Faith &amp; Fitness gear, made for training and made to start conversations. Every piece carries the cross, and every order supports the work.
            </p>
            <ul className="price-list">
              {apparel.map((a) => (
                <li key={a.name}>
                  <span>{a.name}</span>
                  <span className="dots" aria-hidden="true" />
                  <span className="price">${a.price}</span>
                </li>
              ))}
            </ul>
            <div className="apparel-ctas">
              <Magnet strength={7}>
                <StarBorder href={links.shop} {...ext} className="btn-star">
                  Shop Faith &amp; Fitness Apparel
                </StarBorder>
              </Magnet>
              <a className="btn btn-ghost-dark" href={links.teamStore} {...ext}>
                Rash guards &amp; team gear ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <Squares className="contact-squares" size={64} speed={0.2} />
      <div className="wrap contact-inner">
        <p className="kicker kicker-light">
          <span>07</span> Let’s work
        </p>
        <h2 className="contact-title">
          <SplitText as="span" className="ct-line" text="Your path to" splitBy="words" stagger={0.08} />
          <SplitText as="span" className="ct-line ct-red" text="greatness" stagger={0.04} delay={0.2} />
          <SplitText as="span" className="ct-line" text="starts today." splitBy="words" stagger={0.08} delay={0.4} />
        </h2>
        <p className="contact-lede">
          Personal coaching, group bootcamps, meal plans, apparel orders, donations or volunteering. Call, text or message Ernest and he’ll get back to you.
        </p>
        <div className="contact-cards">
          <SpotlightCard className="ccard" color="rgba(200, 16, 46, 0.25)">
            <span className="ccard-label">Call or text</span>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </SpotlightCard>
          <SpotlightCard className="ccard" color="rgba(200, 16, 46, 0.25)">
            <span className="ccard-label">Email</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </SpotlightCard>
          <SpotlightCard className="ccard" color="rgba(200, 16, 46, 0.25)">
            <span className="ccard-label">WhatsApp</span>
            <a href={links.whatsapp} {...ext}>
              Message Ernest ↗
            </a>
          </SpotlightCard>
          <SpotlightCard className="ccard" color="rgba(200, 16, 46, 0.25)">
            <span className="ccard-label">Give on Cash App</span>
            <a href={links.cashapp} {...ext}>
              {contact.cashtag}
            </a>
          </SpotlightCard>
        </div>
        <div className="contact-ctas">
          <Magnet strength={6}>
            <StarBorder href={contact.phoneHref} className="btn-star">
              Book your first session
            </StarBorder>
          </Magnet>
        </div>
        <ul className="socials" aria-label="Follow Ernest">
          <li>
            <a href={links.tiktok} {...ext} aria-label="TikTok">
              <Social name="tiktok" />
            </a>
          </li>
          <li>
            <a href={links.instagram} {...ext} aria-label="Instagram">
              <Social name="instagram" />
            </a>
          </li>
          <li>
            <a href={links.youtube} {...ext} aria-label="YouTube">
              <Social name="youtube" />
            </a>
          </li>
          <li>
            <a href={links.threads} {...ext} aria-label="Threads">
              <Social name="threads" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Cross />
          <div>
            <strong>Ernest Lazard</strong>
            <span>Faith &amp; Fitness · Lafayette, Louisiana</span>
          </div>
        </div>
        <p className="footer-verse">Discipline today builds a better tomorrow.</p>
        <p className="footer-small">© 2026 E.Lazard Faith and Fitness Foundation. A 501(c)(3) non-profit.</p>
      </div>
    </footer>
  )
}

export default function App() {
  useSmoothScroll()
  return (
    <ClickSpark color="#F2A93B">
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Mantras />
        <About />
        <Coaching />
        <Feed />
        <Train />
        <Foundation />
        <Scripture />
        <Apparel />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  )
}
