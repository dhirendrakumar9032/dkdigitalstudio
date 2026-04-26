import Seo from '../components/Seo';

const services = [
  {
    icon: '🔄',
    tone: 'tone-lavender',
    title: 'Research & Analysis',
    description:
      'Competitor and audience analysis to design a website that matches your business goals and customer behavior.',
  },
  {
    icon: '🧩',
    tone: 'tone-peach',
    title: 'Web Development',
    description:
      'Custom multi-page websites built with modern frontend practices and scalable component-based structure.',
  },
  {
    icon: '📦',
    tone: 'tone-yellow',
    title: 'Branding Setup',
    description:
      'Strong visual hierarchy, business color system, and typography choices that improve brand recall.',
  },
  {
    icon: '🖥️',
    tone: 'tone-blue',
    title: 'UI/UX Development',
    description:
      'Clean user journeys, conversion-focused sections, and responsive layouts for all major screen sizes.',
  },
  {
    icon: '📈',
    tone: 'tone-cyan',
    title: 'SEO Performance',
    description:
      'Fast loading pages, semantic structure, and optimized content blocks to help websites rank better.',
  },
  {
    icon: '🛠️',
    tone: 'tone-pink',
    title: 'Support & Maintenance',
    description:
      'Monthly updates, content changes, and technical support to keep your website healthy and reliable.',
  },
];

const sampleWebsites = [
  {
    icon: '⚙️',
    image: '/images/sample-business-site.svg',
    title: 'Modern UI/UX business website for local service brand',
    description: 'Inspired by blog-card layout style. Click to view sample collection.',
    link: 'https://themeforest.net/category/site-templates?term=agency+portfolio',
  },
  {
    icon: '📊',
    image: '/images/sample-school-site.svg',
    title: 'Education and school website with admission-focused pages',
    description: 'Clean visual hierarchy with enquiry-driven sections and trust blocks.',
    link: 'https://themeforest.net/category/site-templates?term=school',
  },
  {
    icon: '💼',
    image: '/images/sample-salon-site.svg',
    title: 'Shop and salon website sample with booking-first design',
    description: 'Great for local stores, beauty salons, and product showcase websites.',
    link: 'https://themeforest.net/category/site-templates?term=salon+shop',
  },
];

function ServicesPage() {
  return (
    <section className="container page-section reveal">
      <Seo
        title="Services"
        description="Affordable website services including web design, development, SEO optimization, and maintenance for small businesses."
      />

      <div className="services-intro">
        <p className="eyebrow">What We Offer</p>
        <h1>Affordable Services</h1>
        <p className="section-copy">
          Complete web design and development services to help your business look premium and convert
          visitors into customers.
        </p>
      </div>

      <div className="services-card-grid">
        {services.map((service) => (
          <article key={service.title} className="service-tile">
            <span className={`service-icon ${service.tone}`} aria-hidden="true">
              {service.icon}
            </span>
            <h3>{service.title}</h3>
            <p className="muted">{service.description}</p>
          </article>
        ))}
      </div>

      <div className="sample-links-section">
        <p className="eyebrow">Sample Websites</p>
        <h2>Blog-Style Website Cards</h2>
        <p className="section-copy">
          As requested, these sample website links are styled like blog cards from your reference design.
        </p>

        <div className="blog-link-grid">
          {sampleWebsites.map((sample) => (
            <article key={sample.title} className="blog-link-card">
              <img
                src={sample.image}
                alt={sample.title}
                className="blog-thumb"
                width="1200"
                height="720"
                loading="lazy"
              />
              <span className="blog-badge" aria-hidden="true">
                {sample.icon}
              </span>
              <h3>{sample.title}</h3>
              <p className="muted">{sample.description}</p>
              <a href={sample.link} target="_blank" rel="noreferrer" className="learn-link">
                Visit Sample ↗
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;
