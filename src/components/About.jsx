import { Infinity as InfinityIcon, Disc, Zap } from 'lucide-react';

const ABOUT_PILLARS = [
  {
    id: 'creativity',
    title: 'Creativity Without Limits',
    description:
      'Fresh visual thinking tailored to your story, never recycled from generic corporate templates.',
    Icon: InfinityIcon,
  },
  {
    id: 'purpose',
    title: 'Purpose-Driven Design',
    description:
      'Every layout, headline, and interaction is crafted to earn trust and guide visitors toward action.',
    Icon: Disc,
  },
  {
    id: 'innovation',
    title: 'Innovation Through Technology',
    description:
      'Combining modern web engineering with emerging AI motion workflows to deliver studio-grade results faster.',
    Icon: Zap,
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-left reveal">
          <div className="eyebrow">
            <span className="eyebrow-bracket">[</span>
            <span>ABOUT BLUEPEAK</span>
            <span className="eyebrow-bracket">]</span>
          </div>

          <h2 className="about-heading">
            Small Team
            <br />
            Energy. Big Ideas.
          </h2>

          <div className="about-copy">
            <p className="about-paragraph">
              Bluepeak is built around one simple belief: every great idea
              deserves a powerful digital presence.
            </p>
            <p className="about-paragraph">
              We combine web development, creative design, and emerging
              AI-powered technologies to help businesses, authors, and startups
              communicate better, look better, and grow online.
            </p>
            <p className="about-highlight">
              We don&apos;t just create digital products. We create experiences
              that make people pay attention.
            </p>
          </div>
        </div>

        <div className="about-cards">
          {ABOUT_PILLARS.map(({ id, title, description, Icon }) => (
            <article key={id} className="about-feature-card glass-surface reveal">
              <span className="glass-icon-badge" aria-hidden="true">
                <Icon size={18} strokeWidth={1.85} />
              </span>
              <div>
                <h3 className="about-feature-title">{title}</h3>
                <p className="about-feature-desc">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
