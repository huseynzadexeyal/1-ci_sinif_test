const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';

/** 0–3 stars from a 0–1 score: 90%+ = 3, 70%+ = 2, 50%+ = 1. */
export function starsFor(ratio) {
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.5) return 1;
  return 0;
}

export default function StarRating({ count }) {
  return (
    <div className="stars" role="img" aria-label={`${count} ulduz`}>
      {[0, 1, 2].map((i) => {
        const on = i < count;
        return (
          <svg key={i} viewBox="0 0 24 24" className={on ? 'on' : ''} aria-hidden="true">
            <path
              d={STAR}
              fill={on ? '#f5b400' : 'var(--line)'}
              stroke={on ? '#c98a00' : 'var(--line)'}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}
