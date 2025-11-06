import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
  brand,
  navigation,
  heroSection,
  solutionHighlights,
  pricingPlans,
  testimonials,
  resourceHighlights,
  faqs,
  contactDetails,
  socialLinks,
  metrics,
  partnerLogos,
} from './data/siteContent';
import './App.css';
import { FiMonitor, FiTrendingUp, FiZap } from 'react-icons/fi';

const iconMap = {
  FiMonitor: <FiMonitor />,
  FiZap: <FiZap />,
  FiTrendingUp: <FiTrendingUp />,
};

const Layout = ({ children }) => (
  <div className="App">
    <div className="layout">
      <nav className="container nav-bar">
        <Link to="/" className="nav-brand">
          {brand.name}
        </Link>
        <div className="nav-links">
          {navigation.map((item) => (
            <Link key={item.label} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link className="btn btn-ghost" to={brand.secondaryAction.path}>
            {brand.secondaryAction.label}
          </Link>
          <Link className="btn btn-primary" to={brand.primaryAction.path}>
            {brand.primaryAction.label}
          </Link>
        </div>
      </nav>
      <main>{children}</main>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <h3>{brand.name}</h3>
              <p>{brand.tagline}</p>
            </div>
            <div className="footer-links">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
            <span>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  </div>
);

const Hero = () => (
  <section className="hero container">
    <span className="hero-eyebrow">{heroSection.eyebrow}</span>
    <h1>{heroSection.title}</h1>
    <p>{heroSection.copy}</p>
    <div className="hero-actions">
      <Link to={brand.primaryAction.path} className="btn btn-primary">
        {brand.primaryAction.label}
      </Link>
      <Link to={brand.secondaryAction.path} className="btn btn-ghost">
        {brand.secondaryAction.label}
      </Link>
    </div>
    <div className="hero-highlights">
      {heroSection.highlights.map((item) => (
        <div key={item} className="hero-highlight-card">
          {item}
        </div>
      ))}
    </div>
    <div className="stats-band">
      {heroSection.stats.map((stat) => (
        <div key={stat.label} className="stats-item">
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
    <div className="metrics-bar">
      {metrics.map((metric) => (
        <div key={metric.label} className="metric">
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  </section>
);

const Solutions = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Solutions engineered for your next leap</h2>
      <p>
        Strategy, design, and automation built around the nuances of Black-owned brands.
        We orchestrate experiences that convert first-time shoppers into lifelong fans.
      </p>
    </div>
    <div className="solution-grid">
      {solutionHighlights.map((solution) => (
        <div key={solution.title} className="solution-card">
          <span>{iconMap[solution.icon]}</span>
          <h3>{solution.title}</h3>
          <p>{solution.description}</p>
        </div>
      ))}
    </div>
  </section>
);

const Pricing = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Flexible partnership tiers</h2>
      <p>
        Choose the engagement that aligns with your growth horizon. Every plan includes
        a dedicated strategist and conversion performance reporting.
      </p>
    </div>
    <div className="pricing-grid">
      {pricingPlans.map((plan) => (
        <div
          key={plan.name}
          className={`pricing-card ${plan.highlight ? 'highlighted' : ''}`}
        >
          <span className="plan-name">{plan.name}</span>
          <span className="plan-price">{plan.price}</span>
          <span>{plan.cadence}</span>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <Link className="btn btn-primary" to="/contact">
            Start a conversation
          </Link>
        </div>
      ))}
    </div>
  </section>
);

const Testimonials = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Stories from founders we champion</h2>
      <p>
        We amplify the voices of Black-owned brands building resilient commerce ecosystems.
        Hear how tailored Shopify experiences unlocked growth.
      </p>
    </div>
    <div className="testimonial-grid">
      {testimonials.map((item) => (
        <article key={item.author} className="testimonial-card">
          <blockquote>“{item.quote}”</blockquote>
          <cite>
            {item.author} · {item.role}
          </cite>
        </article>
      ))}
    </div>
  </section>
);

const Resources = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Resources to keep momentum</h2>
      <p>
        Download playbooks, reports, and templates crafted for emerging leaders shaping culture and commerce.
      </p>
    </div>
    <div className="resource-grid">
      {resourceHighlights.map((resource) => (
        <div key={resource.title} className="resource-card">
          <h3>{resource.title}</h3>
          <p>{resource.description}</p>
          <a href="/resources" aria-label={resource.linkLabel}>
            {resource.linkLabel} →
          </a>
        </div>
      ))}
    </div>
    <div className="partners">
      {partnerLogos.map((partner) => (
        <span key={partner}>{partner}</span>
      ))}
    </div>
  </section>
);

const FAQ = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Frequently asked</h2>
      <p>
        Answers to the questions brands ask when aligning with BlackSmart as their Shopify partner.
      </p>
    </div>
    <div className="faq-grid">
      {faqs.map((faq) => (
        <div key={faq.question} className="faq-item">
          <strong>{faq.question}</strong>
          <span>{faq.answer}</span>
        </div>
      ))}
    </div>
  </section>
);

const Contact = () => (
  <section className="section container">
    <div className="section-header">
      <h2>{contactDetails.headline}</h2>
      <p>{contactDetails.subcopy}</p>
    </div>
    <div className="contact-card">
      <div className="contact-details">
        <strong>Email</strong>
        <span>{contactDetails.email}</span>
      </div>
      <div className="contact-details">
        <strong>Phone</strong>
        <span>{contactDetails.phone}</span>
      </div>
      <div className="contact-details">
        <strong>Address</strong>
        <span>{contactDetails.address}</span>
      </div>
      <div className="contact-details">
        <strong>Availability</strong>
        <span>{contactDetails.availability}</span>
      </div>
      <a className="btn btn-primary" href={`mailto:${contactDetails.email}`}>
        Schedule a consultation
      </a>
    </div>
  </section>
);

const CoverImage = () => (
  <div className="cover-image container">
    <img
      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80"
      alt="Creative team collaborating in a modern workspace"
      loading="lazy"
    />
  </div>
);

const HomePage = () => (
  <>
    <Hero />
    <CoverImage />
    <Solutions />
    <Pricing />
    <Testimonials />
    <Resources />
    <FAQ />
    <Contact />
  </>
);

const SolutionsPage = () => (
  <>
    <Hero />
    <Solutions />
    <Resources />
    <Contact />
  </>
);

const PricingPage = () => (
  <>
    <Hero />
    <Pricing />
    <FAQ />
    <Contact />
  </>
);

const ResourcesPage = () => (
  <>
    <Hero />
    <Resources />
    <Contact />
  </>
);

const PrivacyPage = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Privacy Policy</h2>
      <p>
        We prioritize data stewardship grounded in respect for your community. This summary outlines how we protect and utilize information.
      </p>
    </div>
    <div className="faq-grid">
      <div className="faq-item">
        <strong>Information collection</strong>
        <span>
          We collect business and contact information submitted through forms. We do not track visitors with third-party cookies.
        </span>
      </div>
      <div className="faq-item">
        <strong>Usage</strong>
        <span>
          Data supports project scoping, onboarding, and service delivery. We never sell or rent your personal information.
        </span>
      </div>
      <div className="faq-item">
        <strong>Retention & access</strong>
        <span>
          We retain data for active collaborations and remove inactive records every 12 months. Request updates anytime via {contactDetails.email}.
        </span>
      </div>
    </div>
  </section>
);

const TermsPage = () => (
  <section className="section container">
    <div className="section-header">
      <h2>Terms of Partnership</h2>
      <p>
        These terms frame our commitments while ensuring transparency and accountability across every build sprint.
      </p>
    </div>
    <div className="faq-grid">
      <div className="faq-item">
        <strong>Engagement scope</strong>
        <span>
          Each partnership begins with a collaborative roadmap. Additional features or integrations are captured via co-signed change requests.
        </span>
      </div>
      <div className="faq-item">
        <strong>Payment terms</strong>
        <span>
          Fixed-fee projects follow a 40-40-20 milestone structure. Retainers are billed at the top of each month for the upcoming sprint cycle.
        </span>
      </div>
      <div className="faq-item">
        <strong>Intellectual property</strong>
        <span>
          All deliverables transfer upon final payment. We retain the right to showcase anonymized work in our portfolio unless otherwise requested.
        </span>
      </div>
    </div>
  </section>
);

const ContactPage = () => <Contact />;

const App = () => (
  <Router>
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </Layout>
  </Router>
);

export default App;
