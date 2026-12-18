import ActionButtonPair from './ActionButtonPair';

const VISION_CARDS = [
  {
    id: '01',
    label: '01 / FIRST PRINCIPLES',
    title: 'Built From Scratch, Never Recycled.',
    description:
      'Every website, book trailer, and digital identity begins with your story and conversion goals—never a generic template.',
    featured: false,
  },
  {
    id: '02',
    label: '02 / AI + HUMAN CRAFT',
    title: 'Studio Precision at Startup Speed.',
    description:
      'We pair emerging AI motion workflows with deliberate typography and clean front-end engineering for sharper, faster launches.',
    featured: false,
  },
  {
    id: '03',
    label: '03 / OPEN FOR PROJECTS',
    title: 'Founding Client Slots Available.',
    description:
      "Ready to be one of Bluepeak's flagship launches? Let's turn your concept into our next featured release.",
    featured: true,
  },
];

export default function Vision({ onClaimSlot }) {
  return (
    <section id="vision" className="vision-section">
      <div className="container">
        <div className="section-header-split reveal">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-bracket">[</span>
              <span>FIRST WAVE &middot; COMING SOON</span>
              <span className="eyebrow-bracket">]</span>
            </div>
            <h2 className="section-heading">
              A Blank Canvas
              <br />
              For What&apos;s Next.
            </h2>
          </div>

          <p className="section-subcopy">
            Our inaugural client launches are currently in motion. Rather than
            padding this space with filler, we&apos;re partnering with ambitious
            founders, authors, and growing brands ready to build something
            original from day one.
          </p>
        </div>

        <div className="vision-grid">
          {VISION_CARDS.map(({ id, label, title, description, featured }) => (
            <article
              key={id}
              className={`vision-card glass-surface reveal ${
                featured ? 'vision-card--featured glass-surface--featured' : ''
              }`}
            >
              <span className="vision-card-label">{label}</span>
              <h3 className="vision-card-title">{title}</h3>
              <p className="vision-card-desc">{description}</p>

              {featured && (
                <div className="vision-card-cta">
                  <ActionButtonPair
                    label="Claim a Founding Slot"
                    onClick={onClaimSlot}
                    ariaLabel="Claim a founding slot"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
