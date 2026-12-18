import { PanelTop, Clapperboard, Sparkles } from 'lucide-react';

const SERVICE_CARDS = [
  {
    id: '01',
    label: '01 — WEB DESIGN & DEV',
    title: 'Websites Built to Convert',
    description:
      'Beautiful, responsive, conversion-focused websites that give your business a strong digital foundation.',
    Icon: PanelTop,
    items: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'Author websites',
      'Startup websites',
    ],
  },
  {
    id: '02',
    label: '02 — AI MOTION & VIDEO',
    title: 'Cinematic Storytelling',
    description:
      'Eye-catching visual storytelling that transforms ideas, products, and brands into engaging experiences.',
    Icon: Clapperboard,
    items: [
      'AI-powered promotional videos',
      'Book trailers',
      'Product advertisements',
      'Brand motion visuals',
      'Social media videos',
    ],
  },
  {
    id: '03',
    label: '03 — CREATIVE SOLUTIONS',
    title: 'Identity & Brand Systems',
    description:
      'Thoughtful digital creativity that helps brands communicate their identity and connect with their audience.',
    Icon: Sparkles,
    items: [
      'Digital branding',
      'Social media creatives',
      'Marketing visuals',
      'Creative campaign assets',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-split reveal">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-bracket">[</span>
              <span>CAPABILITIES</span>
              <span className="eyebrow-bracket">]</span>
            </div>
            <h2 className="section-heading">What We Bring To The Table.</h2>
          </div>

          <p className="section-subcopy">
            Creative solutions designed to help your brand stand out, connect,
            and grow.
          </p>
        </div>

        <div className="services-grid">
          {SERVICE_CARDS.map(({ id, label, title, description, Icon, items }) => (
            <article key={id} className="service-card glass-surface reveal">
              <div className="service-card-top">
                <span className="service-card-label">{label}</span>
                <span className="glass-icon-badge" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.75} />
                </span>
              </div>

              <h3 className="service-card-title">{title}</h3>
              <p className="service-card-desc">{description}</p>

              <hr className="service-card-divider" />

              <ul className="service-card-list">
                {items.map((item) => (
                  <li key={item} className="service-card-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
