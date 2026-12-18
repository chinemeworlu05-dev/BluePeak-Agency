import ActionButtonPair from './ActionButtonPair';

export default function Hero({ onBookCall }) {
  return (
    <div id="home" className="hero-wrapper">
      {/* Sweeping luminous blue curve across the hero background */}
      <div className="hero-curve-layer" aria-hidden="true">
        <svg
          className="hero-curve-svg"
          viewBox="0 0 1440 688"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroCurveStroke" x1="12%" y1="15%" x2="90%" y2="85%">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0" />
              <stop offset="16%" stopColor="#2563EB" stopOpacity="0.6" />
              <stop offset="45%" stopColor="#60A5FA" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#3B82F6" stopOpacity="0.68" />
              <stop offset="93%" stopColor="#1D4ED8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="heroCurveBloom" x1="12%" y1="15%" x2="90%" y2="85%">
              <stop offset="0%" stopColor="#1E40AF" stopOpacity="0" />
              <stop offset="20%" stopColor="#287BFF" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.72" />
              <stop offset="80%" stopColor="#2563EB" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0" />
            </linearGradient>

            <filter id="blueGlowWide" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="16" />
            </filter>

            <filter id="blueGlowMid" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="5.5" />
            </filter>
          </defs>

          <g className="hero-curve-glow">
            <path
              d="M 140 155 C 245 315, 420 470, 740 545 C 975 600, 1185 612, 1340 605"
              stroke="url(#heroCurveBloom)"
              strokeWidth="26"
              strokeLinecap="round"
              filter="url(#blueGlowWide)"
            />
            <path
              d="M 140 155 C 245 315, 420 470, 740 545 C 975 600, 1185 612, 1340 605"
              stroke="url(#heroCurveBloom)"
              strokeWidth="8"
              strokeLinecap="round"
              filter="url(#blueGlowMid)"
            />
            <path
              d="M 140 155 C 245 315, 420 470, 740 545 C 975 600, 1185 612, 1340 605"
              stroke="url(#heroCurveStroke)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow eyebrow--hero">
              <span className="eyebrow-bracket">[</span>
              <span>CREATIVE DIGITAL AGENCY</span>
              <span className="eyebrow-bracket">]</span>
            </div>

            <h1 className="hero-title">
              We Build Digital
              <br />
              Experiences That
              <br />
              Move Brands Forward
            </h1>

            <p className="hero-description">
              From powerful websites to captivating AI-powered visuals, we help
              authors, startups, and ambitious businesses turn ideas into digital
              experiences that stand out.
            </p>

            <div className="hero-actions">
              <ActionButtonPair
                label="Book A Call"
                onClick={onBookCall}
                ariaLabel="Book a call"
              />
              <a href="#vision" className="hero-secondary-link">
                Explore Our Vision
              </a>
            </div>
          </div>

          <aside
            className="hero-studio-card glass-surface glass-surface--elevated"
            aria-label="Bluepeak Studio summary"
          >
            <span className="hero-studio-label">BLUEPEAK STUDIO</span>
            <h2 className="hero-studio-heading">
              Creative Thinking. Digital Execution.
              <br />
              Real Impact.
            </h2>
            <p className="hero-studio-tags">
              Web Design &middot; AI Motion Videos &middot; Brand Systems
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
