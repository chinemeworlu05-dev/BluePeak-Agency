import { ArrowUpRight } from 'lucide-react';

/**
 * Signature white pill CTA paired with a circular arrow button.
 */
export default function ActionButtonPair({
  label,
  onClick,
  type = 'button',
  ariaLabel,
  className = '',
}) {
  return (
    <div className={`cta-pair ${className}`.trim()}>
      <button type={type} className="btn-pill" onClick={onClick}>
        {label}
      </button>
      <button
        type={type}
        className="btn-circle-arrow"
        onClick={onClick}
        aria-label={ariaLabel || label}
      >
        <ArrowUpRight size={17} strokeWidth={1.9} />
      </button>
    </div>
  );
}
