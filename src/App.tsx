import { type ReactNode } from 'react'
import { FaqAccordion } from './components/FaqAccordion'
import { Header } from './components/Header'
import { PilotRequestForm } from './components/PilotRequestForm'
import {
  CAPABILITY_CARDS,
  COVERAGE_TIMELINE,
  HOW_IT_WORKS_STEPS,
  NAV_LINKS,
  PRICING_ROWS,
} from './data/content'
import { useReveal } from './lib/useReveal'

const CURRENT_YEAR = new Date().getFullYear()

function RevealBlock({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const { ref, isVisible } = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

function CapabilityIcon({ index }: { index: number }) {
  const icons = [
    // 0: Route map
    <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </svg>,
    // 1: Document check
    <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="m9 15 2 2 4-4" />
    </svg>,
    // 2: Evidence file
    <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>,
    // 3: Tracker / calendar
    <svg key="3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>,
    // 4: Source-linked guidance
    <svg key="4" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>,
    // 5: Regulator updates
    <svg key="5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>,
  ]
  return <span className="bento-icon">{icons[index % icons.length]}</span>
}

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        {/* 1. HOME */}
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="hero-stagger-1">
                <span className="badge badge-dev">
                  <span className="badge-dot" aria-hidden="true" />
                  In development
                </span>

                <h1 className="hero-title">
                  Know your next step towards UK professional registration.
                </h1>
              </div>

              <p className="hero-copy hero-stagger-2">
                ProRoute is being developed for overseas-qualified health
                professionals living in the UK. It brings together your
                registration route, documents and dates so you can see what to
                do next. The first planned pilot focuses on nurses and midwives
                preparing for NMC registration.
              </p>

              <div className="hero-ctas hero-stagger-3">
                <a href="#request-a-pilot" className="btn btn-primary">
                  Request a Pilot
                </a>
                <a href="#platform" className="btn btn-secondary">
                  Explore the Platform
                </a>
              </div>
            </div>

            <aside
              className="preview-stage hero-stagger-4"
              aria-label="Illustrative product preview"
            >
              <div className="preview-backdrop" aria-hidden="true" />
              <div className="preview-card">
                <div className="preview-header">
                  <span className="preview-label">
                    Illustrative product preview
                  </span>
                  <span className="preview-route-tag">
                    Sample NMC route (planned)
                  </span>
                </div>

                <div className="preview-body">
                  <div className="preview-next-action">
                    <div className="preview-next-kicker">Next valid action</div>
                    <p className="preview-next-title">
                      Request your transcript from your university
                    </p>
                    <p className="preview-next-reason">
                      Comes first because direct issue from your overseas
                      university typically has the longest arrival lead time
                      before submission.
                    </p>
                  </div>

                  <div>
                    <div className="preview-docs-heading">
                      Sample document statuses
                    </div>
                    <ul className="preview-doc-list">
                      <li className="preview-doc-item">
                        <div>
                          <div className="preview-doc-name">
                            University academic transcript
                          </div>
                          <div className="preview-doc-meta">
                            Direct issue from overseas university
                          </div>
                        </div>
                        <span className="status-pill status-action">
                          Request now
                        </span>
                      </li>

                      <li className="preview-doc-item">
                        <div>
                          <div className="preview-doc-name">
                            Nursing degree certificate
                          </div>
                          <div className="preview-doc-meta">
                            Certified copy required
                          </div>
                        </div>
                        <span className="status-pill status-pending">
                          Certification needed
                        </span>
                      </li>

                      <li className="preview-doc-item">
                        <div>
                          <div className="preview-doc-name">
                            English language test result
                          </div>
                          <div className="preview-doc-meta">
                            Validity window tracked
                          </div>
                        </div>
                        <span className="status-pill status-ready">
                          Details recorded
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="section section-warm">
          <div className="container">
            <RevealBlock>
              <span className="section-eyebrow">About</span>
              <h2 className="section-title">
                One route for requirements, documents, and timing
              </h2>

              <div className="about-layout">
                <div className="problem-panel">
                  <h3>The practical problem</h3>
                  <p>
                    An internationally qualified applicant has to interpret the
                    regulator’s published requirements, identify what each
                    document must show, chase records from overseas issuers, and
                    track deadlines and test validity.
                  </p>
                  <p>
                    A missing certified copy, translation, or issuer-supplied
                    document can affect the order of the next steps. ProRoute is
                    designed to bring these tasks into one route.
                  </p>
                </div>

                <div>
                  <h3 className="subsection-title" style={{ marginTop: 0 }}>
                    Founders
                  </h3>
                  <div className="founders-stack">
                    <article className="card">
                      <h4 className="card-title">Trusha Monani</h4>
                      <div className="card-role">
                        Co-founder and Chief Executive Officer
                      </div>
                      <p>
                        Trusha leads the business, rulebook programme, and
                        customer relationships. She has more than eight years of
                        experience assessing applications and validating records
                        against published requirements, including at Talent Care
                        Education and Neo Education. She holds a master’s degree
                        in International Management and Business Development
                        from Glasgow Caledonian University, London.
                      </p>
                    </article>

                    <article className="card">
                      <h4 className="card-title">Roshan Kumar Shah</h4>
                      <div className="card-role">
                        Co-founder and Chief Product Officer
                      </div>
                      <p>
                        Roshan leads the product, including intake, route
                        mapping, tracking, and the user experience. He is the
                        founder and technical product lead of Creatify AI and
                        previously designed mobile banking journeys and
                        supported product testing at mBank Technology. He holds
                        an MSc in International Business from York St John
                        University.
                      </p>
                    </article>
                  </div>
                </div>
              </div>

              <div className="engineering-banner">
                <h3 className="subsection-title" style={{ marginTop: 0, marginBottom: '0.25rem' }}>
                  Engineering team
                </h3>
                <h4 className="card-title" style={{ marginBottom: '0.25rem' }}>
                  Dhinoja Rajan Ajaybhai
                </h4>
                <div className="card-role" style={{ marginBottom: '0.45rem' }}>
                  Planned Lead AI Engineer (from Month 1)
                </div>
                <p style={{ marginBottom: 0 }}>
                  His remit covers the rulebook engine, document extraction, and
                  guidance.
                </p>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 3. PLATFORM */}
        <section id="platform" className="section">
          <div className="container">
            <RevealBlock>
              <span className="section-eyebrow">Platform</span>
              <h2 className="section-title">
                Requirement-linked planning built around published rules
              </h2>
              <p className="section-lead">
                ProRoute links each piece of evidence to the published regulator
                requirement it is intended to meet, records the source and
                issuer, and considers timing and dependencies when working out
                what can happen next. When a rule changes, the planned platform
                can recalculate the affected route, evidence file, dates, and
                next action.
              </p>

              <div className="bento-grid">
                {CAPABILITY_CARDS.map((card, index) => (
                  <article
                    key={card.title}
                    className={`bento-card ${index < 2 ? 'bento-card-featured' : ''}`}
                  >
                    <CapabilityIcon index={index} />
                    <h3 className="card-title">{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                ))}
              </div>

              <h3 className="subsection-title">Planned coverage</h3>
              <p className="section-lead" style={{ marginBottom: '1.35rem' }}>
                Month numbers below are relative to the plan’s April 2027 start.
              </p>

              <ol className="timeline-list">
                {COVERAGE_TIMELINE.map((item) => (
                  <li key={item.period} className="timeline-item">
                    <span className="timeline-month">{item.period}</span>
                    <p className="timeline-text">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </RevealBlock>
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section id="how-it-works" className="section section-warm">
          <div className="container">
            <RevealBlock>
              <span className="section-eyebrow">How It Works</span>
              <h2 className="section-title">
                Six steps in the planned product
              </h2>
              <p className="section-lead">
                The steps below describe how the planned platform will guide
                applicants from initial intake through to readiness for
                regulator submission.
              </p>

              <ol className="steps-grid">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <li key={item.step} className="step-card">
                    <span className="step-number" aria-hidden="true">
                      {item.step}
                    </span>
                    <h3 className="card-title">{item.title}</h3>
                    <p style={{ marginBottom: 0 }}>{item.description}</p>
                  </li>
                ))}
              </ol>

              <aside
                className="example-strip"
                aria-label="Illustrative example"
              >
                <div>
                  <span className="example-badge">Illustrative example</span>
                  <h3 className="card-title">
                    Asha’s NMC route example (illustrative only)
                  </h3>
                  <p style={{ marginBottom: 0 }}>
                    Asha trained as a nurse in India and works in a care home in
                    England. Her NMC route example shows a degree certificate
                    flagged for a certified copy and a transcript requested
                    directly from her university. This is an illustrative
                    example rather than a rule for every applicant.
                  </p>
                </div>

                <div className="example-highlight">
                  <div className="preview-next-kicker">Example next action</div>
                  <p className="preview-next-title" style={{ marginBottom: '0.35rem' }}>
                    Request the university transcript first
                  </p>
                  <p className="preview-next-reason">
                    Prioritised because direct overseas university issue is
                    expected to take longest.
                  </p>
                </div>
              </aside>
            </RevealBlock>
          </div>
        </section>

        {/* 5. MARKET & PRICING */}
        <section id="market-pricing" className="section">
          <div className="container">
            <RevealBlock>
              <span className="section-eyebrow">Market &amp; Pricing</span>
              <h2 className="section-title">Who ProRoute is for</h2>
              <p className="section-lead">
                ProRoute starts with overseas-qualified nurses and midwives
                living in the UK who are preparing for NMC registration, before
                expanding to further health professions, employers, and Ireland.
              </p>

              <div className="audience-grid">
                <div className="audience-card">
                  <h3>First audience</h3>
                  <p>
                    Overseas-qualified nurses and midwives living in the UK
                    preparing for NMC registration.
                  </p>
                </div>
                <div className="audience-card">
                  <h3>Later planned audiences</h3>
                  <p>
                    Internationally qualified allied health professionals,
                    pharmacists, and care employers supporting staff.
                  </p>
                </div>
                <div className="audience-card">
                  <h3>Future market</h3>
                  <p>
                    Ireland is planned separately, starting with the NMBI
                    nursing route from Month 30.
                  </p>
                </div>
              </div>

              <h3 className="subsection-title">Planned pricing</h3>

              <div className="pilot-callout">
                <div>
                  <div className="pilot-callout-kicker">
                    Months 5–6 Pilot Cohort
                  </div>
                  <h4 className="pilot-callout-title">Pilot Route Plan</h4>
                  <p className="pilot-callout-meta">
                    One-off pilot price in Months 5–6. Includes the Route Plan
                    for the pilot cohort. Tracking is free until Month 7, with
                    an optional paid Tracking Plan from Month 7.
                  </p>
                </div>
                <div style={{ flexShrink: 0, textAlign: 'left' }}>
                  <div className="pilot-callout-price">£75</div>
                  <a
                    href="#request-a-pilot"
                    className="btn btn-primary"
                    style={{ marginTop: '0.75rem' }}
                  >
                    Request a Pilot
                  </a>
                </div>
              </div>

              <div className="table-wrap">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th scope="col">Offer</th>
                      <th scope="col">Price</th>
                      <th scope="col">Billing and timing</th>
                      <th scope="col">Included</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_ROWS.map((row) => (
                      <tr key={row.offer}>
                        <td>
                          <strong>{row.offer}</strong>
                        </td>
                        <td className="price-cell">{row.price}</td>
                        <td>{row.billingAndTiming}</td>
                        <td>{row.included}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="pricing-note">
                ProRoute pricing is separate from regulator and test provider
                fees.
              </p>

              <PilotRequestForm />
            </RevealBlock>
          </div>
        </section>

        {/* 6. FAQ */}
        <section id="faq" className="section section-warm">
          <div className="container">
            <RevealBlock>
              <div className="faq-layout">
                <div>
                  <span className="section-eyebrow">FAQ</span>
                  <h2 className="section-title">Frequently asked questions</h2>
                  <p className="section-lead" style={{ marginBottom: '1.5rem' }}>
                    Answers about the planned pilot, pricing, regulator
                    boundaries, and employer visibility.
                  </p>
                  <a href="#request-a-pilot" className="btn btn-secondary">
                    Request a Pilot
                  </a>
                </div>

                <FaqAccordion />
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer id="footer" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#home" className="wordmark footer-wordmark">
                ProRoute
              </a>
              <p className="footer-desc">
                Planned professional registration navigator for internationally
                qualified health and care professionals in the UK.
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="footer-nav">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#request-a-pilot">Request a Pilot</a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="footer-bottom">
            <span>
              © {CURRENT_YEAR} ProRoute. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
