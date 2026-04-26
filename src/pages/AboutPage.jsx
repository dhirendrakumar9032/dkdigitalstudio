import Seo from '../components/Seo';

const skillBars = [
  { label: 'Frontend Development', value: 95, color: 'bar-red' },
  { label: 'UI/UX Design', value: 90, color: 'bar-yellow' },
  { label: 'Performance Optimization', value: 88, color: 'bar-cyan' },
];

const experiences = [
  {
    role: 'Frontend Developer II',
    company: 'JLL Technologies',
    period: 'March 2025 - Present',
    points: [
      'Leading development of RELM platform for Chick-fil-A using React, Redux Toolkit, Material UI, AG Grid and FullCalendar.',
      'Improved data-heavy dashboard performance by 30% with virtualization, filtering and optimized rendering.',
      'Improved Core Web Vitals by 35% through code splitting, lazy loading and memoization strategies.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Qapita Fintech India Pvt. Ltd.',
    period: 'January 2022 - March 2025',
    points: [
      'Delivered 10+ major features for Qapmap, a B2B SaaS equity management product.',
      'Built AG Grid based high-performance CapTable and improved large dataset rendering by 40%.',
      'Implemented Vitest + React Testing Library and reduced regression issues by 30%.',
    ],
  },
];

function AboutPage() {
  return (
    <section className="container page-section reveal">
      <Seo
        title="About"
        description="About Dhirendra Kumar, Senior Frontend Developer with experience in React, TypeScript, performance optimization, and scalable UI architecture."
      />

      <div className="about-main-card">
        <div className="about-visual">
          <div className="about-circle-bg" />
          <img src="/images/dhirendra-profile.png" alt="Dhirendra Kumar portrait" className="about-photo" />
        </div>

        <div className="about-content">
          <p className="eyebrow">About Me</p>
          <h1>Dhirendra Kumar</h1>
          <p className="section-copy left-copy">
            Senior Frontend Developer with strong expertise in React, TypeScript, scalable architecture,
            and performance optimization. I help businesses launch clean, modern websites that build
            trust and generate real enquiries.
          </p>

          <div className="about-tabs" role="tablist" aria-label="About sections">
            <span className="active">Skills</span>
            <span>Experience</span>
            <span>Education</span>
          </div>

          <div className="skill-list">
            {skillBars.map((skill) => (
              <div key={skill.label} className="skill-row">
                <div className="skill-row-head">
                  <p>{skill.label}</p>
                  <span>{skill.value}%</span>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <span className={`progress-fill ${skill.color}`} style={{ width: `${skill.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="experience-grid">
        {experiences.map((experience) => (
          <article key={experience.role} className="experience-card">
            <p className="step">{experience.period}</p>
            <h3>{experience.role}</h3>
            <p className="muted strong-muted">{experience.company}</p>
            <ul>
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AboutPage;
