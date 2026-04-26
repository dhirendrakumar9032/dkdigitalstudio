import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const clientTypes = [
  'Schools & Coaching',
  'Boutique Shops',
  'Beauty Salons',
  'Clinics',
  'Local Business',
  'Gym Center'
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Owner, Blossom Beauty Salon',
    review:
      'Dhirendra redesigned our website beautifully. The layout now looks premium and we receive more WhatsApp booking requests weekly.',
  },
  {
    name: 'Rajat Verma',
    role: 'Director, Bright Future School',
    review:
      'Our school website became cleaner, faster, and easier for parents. Admissions and inquiry traffic improved after the new launch.',
  },
  {
    name: 'Sandeep Gupta',
    role: 'Founder, Gupta Electronics',
    review:
      'Great communication and excellent delivery speed. The website now builds trust instantly for new customers.',
  },
];

function HomePage() {
  return (
    <>
      <Seo
        title="Home"
        description="Building modern websites for local businesses, shops, salons, and schools with responsive design and fast performance."
      />

      <section className="container home-hero reveal">
        <div className="hero-header">
          <p className="eyebrow">Web Designer & Frontend Developer</p>
          <h1>Building Modern Websites For Local Businesses</h1>
        </div>

        <div className="offer-banner" role="status" aria-live="polite">
          <p className="offer-tag">Limited Time Offer</p>
          <p className="offer-text">
            Build your website for your business starting at just{' '}
            <strong className="offer-price">₹4999/-</strong>
          </p>
          <Link className="offer-link" to="/contact">
            Claim This Offer
          </Link>
        </div>

        <div className="hero-scene">
          <span className="moving-circle circle-a" aria-hidden="true" />
          <span className="moving-circle circle-b" aria-hidden="true" />
          <span className="moving-circle circle-c" aria-hidden="true" />
          <span className="moving-circle circle-d" aria-hidden="true" />

          <article className="floating-card hello-card">
            <p className="soft-text">Hello, I am</p>
            <p className="card-strong">Dhirendra</p>
          </article>

          <article className="floating-card skills-card">
            <p>React Website Design</p>
            <p>UI/UX + Responsive Pages</p>
          </article>

          <article className="floating-card contact-card">
            <p>dhirendra9032@gmail.com</p>
            <p>+91 86043 90422</p>
          </article>

          <article className="floating-card exp-card">
            <p className="card-number">4+</p>
            <p>Years Experience</p>
          </article>

          <aside className="hero-copy-card">
            <p>
              I design portfolio, business, shop, salon and school websites with a clean look, smooth
              user experience, and fast loading performance.
            </p>
          </aside>

          <div className="hero-avatar-frame">
            <div className="avatar-circle" />
            <img
              src="/images/dhirendra-profile.png"
              alt="Dhirendra Kumar"
              className="hero-avatar"
              width="763"
              height="1023"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="hero-actions">
          <Link className="primary-btn" to="/contact">
            Start Project
          </Link>
          <Link className="ghost-btn" to="/services">
            View Services
          </Link>
        </div>
      </section>

      <section className="container client-strip reveal">
        <h2>Businesses I Work With</h2>
        <div className="client-pill-grid">
          {clientTypes.map((item) => (
            <p key={item} className="client-pill">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="container testimonials reveal">
        <h2>Client Testimonials</h2>
        <p className="section-copy">Reviews from business owners I worked with.</p>

        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <p className="quote">“{testimonial.review}”</p>
              <p className="testimonial-name">{testimonial.name}</p>
              <p className="muted">{testimonial.role}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
