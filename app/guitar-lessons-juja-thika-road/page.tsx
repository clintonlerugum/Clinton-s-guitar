import type { Metadata } from 'next'
import Link from 'next/link'

const pageUrl = 'https://lerugumclintonsguitar.vercel.app/guitar-lessons-juja-thika-road'
const whatsappUrl = 'https://wa.me/254790699017'
const serviceAreas = [
  'Juja',
  'Kalimoni',
  'Witeithie',
  'Ruiru',
  'Membley',
  'Kahawa Wendani',
  'Kahawa Sukari',
  'Kahawa West',
  'Kenyatta University area',
  'Kasarani',
  'Roysambu',
]

export const metadata: Metadata = {
  title: 'Guitar Lessons in Juja & Along Thika Road | Clinton’s Guitar',
  description:
    'Book in-person home-visit guitar lessons in Juja and selected areas along Thika Road, or learn online with Clinton’s Guitar. Lessons for beginners and intermediate players.',
  alternates: {
    canonical: pageUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://lerugumclintonsguitar.vercel.app/#organization',
      name: "Clinton's Guitar",
      url: 'https://lerugumclintonsguitar.vercel.app',
      telephone: '+254790699017',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+254790699017',
        contactType: 'booking',
        url: whatsappUrl,
        areaServed: 'KE',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#guitar-lessons`,
      name: 'Guitar lessons in Juja and along Thika Road',
      serviceType: 'In-person home-visit and online guitar lessons',
      url: pageUrl,
      provider: { '@id': 'https://lerugumclintonsguitar.vercel.app/#organization' },
      areaServed: serviceAreas.map((name) => ({ '@type': 'Place', name })),
      offers: [
        {
          '@type': 'Offer',
          name: 'Single guitar lesson',
          price: '700',
          priceCurrency: 'KES',
        },
        {
          '@type': 'Offer',
          name: 'Four guitar lessons per month',
          price: '2500',
          priceCurrency: 'KES',
        },
        {
          '@type': 'Offer',
          name: 'Eight guitar lessons per month',
          price: '4500',
          priceCurrency: 'KES',
        },
      ],
    },
  ],
}

const lessonTopics = [
  {
    number: '01',
    title: 'Beginner guitar lessons',
    description:
      'Start with guitar fundamentals and a clear, manageable path for building confidence as a new player.',
  },
  {
    number: '02',
    title: 'Acoustic guitar and strumming',
    description:
      'Work on chords, rhythm, and strumming patterns for playing songs on acoustic guitar.',
  },
  {
    number: '03',
    title: 'Fingerstyle guitar',
    description:
      'Develop picking-hand control and explore fingerstyle techniques at a pace suited to your level.',
  },
  {
    number: '04',
    title: 'Intermediate guitar lessons',
    description:
      'Build on existing skills with more involved techniques, coordination, and musical expression.',
  },
  {
    number: '05',
    title: 'Music theory for guitar',
    description:
      'Understand useful music concepts and how they connect to the fretboard and the music you play.',
  },
]

const faqs = [
  {
    question: 'Do you offer guitar lessons in Juja?',
    answer:
      'Yes. Clinton’s Guitar offers in-person home-visit guitar lessons in Juja, as well as online lessons.',
  },
  {
    question: 'Are home guitar lessons available in Ruiru?',
    answer:
      'Home visits are available in selected service areas along Thika Road, including Ruiru. Contact us to confirm availability for your location.',
  },
  {
    question: 'Are guitar lessons available online?',
    answer:
      'Yes. Online guitar lessons are available if you prefer to learn remotely.',
  },
  {
    question: 'How much do guitar lessons cost?',
    answer:
      'A single lesson is KSh 700. Packages are KSh 2,500 for four lessons per month or KSh 4,500 for eight lessons per month.',
  },
  {
    question: 'Can a complete beginner take lessons?',
    answer:
      'Yes. Beginner lessons are available, and intermediate lessons are also offered for players who already have some experience.',
  },
  {
    question: 'How do I book a lesson?',
    answer:
      'Send a message on WhatsApp to discuss your preferred lesson format, area, and a suitable time.',
  },
]

export default function GuitarLessonsJujaThikaRoadPage() {
  return (
    <div className="guitar-lessons-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <nav className="lessons-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Guitar lessons in Juja</span>
      </nav>

      <header className="lessons-hero">
        <div className="lessons-hero-copy">
          <span className="lessons-eyebrow">Juja · Thika Road · Online</span>
          <h1>Guitar Lessons in Juja &amp; Along Thika Road</h1>
          <p>
            Looking for a guitar teacher in Juja? Learn with Clinton’s Guitar through
            in-person home visits in Juja and selected areas along Thika Road, or choose
            online lessons from wherever you are.
          </p>
          <div className="lessons-hero-actions">
            <a className="lessons-button lessons-button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Book a guitar lesson on WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a className="lessons-button lessons-button-secondary" href="tel:+254790699017">
              Call 0790699017
            </a>
          </div>
          <p className="lessons-hero-note">Personal lessons for beginners and intermediate players.</p>
        </div>
        <div className="lessons-hero-mark" aria-hidden="true">
          <span className="lessons-hero-mark-top">CLINTON’S GUITAR</span>
          <svg viewBox="0 0 120 160" fill="none">
            <path d="M75 19 41 92m34-73 7-14m-7 14 12 6M41 92c-14-6-29 1-33 14-4 12 4 25 15 30 12 6 28 1 32-12 3-10-2-19-9-24l8-16c7 5 17 4 22-4 4-6 2-14-4-18-6-4-14-1-18 5-4 7-2 16 4 20m-20 1 23 12m-23-12-9 19m9-19 18-38m-27 57 23 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="lessons-hero-mark-bottom">LEARN · PLAY · GROW</span>
        </div>
        <a className="lessons-hero-scroll" href="#lesson-options">Explore lesson options <span aria-hidden="true">↓</span></a>
      </header>

      <section className="lessons-intro lessons-section" aria-labelledby="lessons-intro-title">
        <div className="lessons-section-heading">
          <span className="lessons-eyebrow">Learn where it works for you</span>
          <h2 id="lessons-intro-title">Guitar lessons built around your learning format</h2>
        </div>
        <div className="lessons-format-grid">
          <article className="lessons-format-card">
            <span className="lessons-card-number">01 / IN PERSON</span>
            <h3>Home-visit guitar lessons</h3>
            <p>
              Get guitar lessons at your home in Juja or a selected area along Thika Road.
              Clinton travels to students; these are service areas, not branch locations.
            </p>
            <a href="#areas-served">See areas served <span aria-hidden="true">→</span></a>
          </article>
          <article className="lessons-format-card">
            <span className="lessons-card-number">02 / ONLINE</span>
            <h3>Learn guitar online</h3>
            <p>
              Prefer to learn remotely? Online guitar lessons are available, so you can work
              on your playing without arranging a home visit.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Ask about online lessons <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section className="lessons-topics lessons-section" id="lesson-options" aria-labelledby="lesson-options-title">
        <div className="lessons-section-heading lessons-section-heading-row">
          <div>
            <span className="lessons-eyebrow">Find your next step</span>
            <h2 id="lesson-options-title">Guitar lessons for your goals</h2>
          </div>
          <p>Choose an area to focus on, from your first chords to more confident playing.</p>
        </div>
        <div className="lessons-topic-list">
          {lessonTopics.map((topic) => (
            <article className="lessons-topic-card" key={topic.number}>
              <span className="lessons-topic-number">{topic.number}</span>
              <div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </div>
              <span className="lessons-topic-mark" aria-hidden="true">♪</span>
            </article>
          ))}
        </div>
      </section>

      <section className="lessons-pricing lessons-section" aria-labelledby="lessons-pricing-title">
        <div className="lessons-section-heading">
          <span className="lessons-eyebrow">Simple lesson packages</span>
          <h2 id="lessons-pricing-title">Guitar lesson prices</h2>
          <p>Choose a single lesson or a monthly package that suits your learning routine.</p>
        </div>
        <div className="lessons-pricing-grid">
          <article className="lessons-price-card">
            <span className="lessons-price-label">ONE LESSON</span>
            <h3><span>KSh</span> 700</h3>
            <p>Single guitar lesson</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Book on WhatsApp <span aria-hidden="true">↗</span></a>
          </article>
          <article className="lessons-price-card lessons-price-card-featured">
            <span className="lessons-price-label">MONTHLY PACKAGE</span>
            <h3><span>KSh</span> 2,500</h3>
            <p>4 guitar lessons per month</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Book on WhatsApp <span aria-hidden="true">↗</span></a>
          </article>
          <article className="lessons-price-card">
            <span className="lessons-price-label">MONTHLY PACKAGE</span>
            <h3><span>KSh</span> 4,500</h3>
            <p>8 guitar lessons per month</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Book on WhatsApp <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <p className="lessons-price-note">Message to confirm lesson availability and arrangements for your area.</p>
      </section>

      <section className="lessons-why lessons-section" aria-labelledby="lessons-why-title">
        <div className="lessons-why-heading">
          <span className="lessons-eyebrow">A thoughtful way to learn</span>
          <h2 id="lessons-why-title">Why learn with Clinton’s Guitar?</h2>
          <p>Choose a learning format and lesson focus that fit your goals.</p>
        </div>
        <ul className="lessons-why-list">
          <li><span aria-hidden="true">01</span><div><strong>Lessons at home</strong><p>Home visits in Juja and selected areas along Thika Road.</p></div></li>
          <li><span aria-hidden="true">02</span><div><strong>Online option</strong><p>Learn remotely if an in-person visit is not convenient.</p></div></li>
          <li><span aria-hidden="true">03</span><div><strong>From beginner to intermediate</strong><p>Explore lessons that reflect your current playing level.</p></div></li>
          <li><span aria-hidden="true">04</span><div><strong>Clear package prices</strong><p>Pick a single lesson or a monthly lesson package.</p></div></li>
        </ul>
      </section>

      <section className="lessons-areas lessons-section" id="areas-served" aria-labelledby="areas-served-title">
        <div>
          <span className="lessons-eyebrow">Home visits by arrangement</span>
          <h2 id="areas-served-title">Areas served around Juja &amp; Thika Road</h2>
          <p>
            Clinton’s Guitar is based in Juja and travels to students in selected areas.
            The locations below are service areas only, not physical branches.
          </p>
        </div>
        <ul className="lessons-area-list">
          {serviceAreas.map((area) => <li key={area}>{area}</li>)}
        </ul>
      </section>

      <section className="lessons-faq lessons-section" aria-labelledby="lessons-faq-title">
        <div className="lessons-section-heading">
          <span className="lessons-eyebrow">Good to know</span>
          <h2 id="lessons-faq-title">Frequently asked questions</h2>
        </div>
        <div className="lessons-faq-list">
          {faqs.map((faq) => (
            <details className="lessons-faq-item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="lessons-booking" aria-labelledby="lessons-booking-title">
        <div>
          <span className="lessons-eyebrow">Your next step starts here</span>
          <h2 id="lessons-booking-title">Ready to start guitar lessons?</h2>
          <p>Message Clinton’s Guitar on WhatsApp to ask about lessons, pricing, and availability.</p>
        </div>
        <a className="lessons-button lessons-button-booking" href={whatsappUrl} target="_blank" rel="noreferrer">
          Book your lesson on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </section>

      <nav className="lessons-internal-links" aria-label="More from Clinton’s Guitar">
        <Link href="/shop">Explore guitar arrangements</Link>
        <Link href="/about">About Clinton’s Guitar</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  )
}
