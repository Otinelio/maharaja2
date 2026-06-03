export function MysorePalace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 200" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M0 200 L0 150 L40 150 L40 120 L60 100 L60 80 L80 80 L80 60 L100 40 L120 60 L120 80 L140 80 L140 100 L160 120 L160 150 L200 150 L200 110 L220 90 L220 70 L240 50 L260 30 L280 50 L300 70 L300 90 L320 110 L320 150 L360 150 L360 100 L380 80 L380 60 L400 30 L420 60 L420 80 L440 100 L440 150 L480 150 L480 110 L500 90 L500 70 L520 50 L540 30 L560 50 L580 70 L580 90 L600 110 L600 150 L640 150 L640 120 L660 100 L660 80 L680 80 L680 60 L700 40 L720 60 L720 80 L740 80 L740 100 L760 120 L760 150 L800 150 L800 200 Z" />
      <path d="M380 60 L400 20 L420 60" />
      <path d="M260 50 L280 10 L300 50" />
      <path d="M540 50 L560 10 L580 50" />
      <circle cx="400" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

export function Elephant({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor">
      {/* Howdah */}
      <path d="M35 18 L65 18 L62 10 L38 10 Z" opacity="0.9" />
      <rect x="40" y="6" width="20" height="4" rx="1" />
      <path d="M48 2 L50 0 L52 2 L50 5 Z" />
      {/* Body */}
      <ellipse cx="50" cy="40" rx="28" ry="18" />
      {/* Head */}
      <circle cx="25" cy="42" r="14" />
      {/* Ear */}
      <ellipse cx="22" cy="38" rx="8" ry="10" opacity="0.85" />
      {/* Trunk */}
      <path d="M14 46 Q5 52 8 62 Q10 66 14 64 Q12 58 18 56 Q22 54 18 50 Z" />
      {/* Tusk */}
      <path d="M16 50 Q12 54 14 58 L18 56 Z" opacity="0.95" />
      {/* Legs */}
      <rect x="32" y="52" width="7" height="20" rx="2" />
      <rect x="44" y="55" width="7" height="20" rx="2" />
      <rect x="56" y="55" width="7" height="20" rx="2" />
      <rect x="68" y="52" width="7" height="20" rx="2" />
      {/* Tail */}
      <path d="M77 38 Q82 38 82 44 Q80 44 78 42 Z" />
      {/* Eye */}
      <circle cx="22" cy="40" r="1.2" fill="#1A1400" />
    </svg>
  );
}

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="0.5">
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <circle cx="100" cy="40" r="6" />
          <path d="M100 46 L100 100" />
          <path d="M94 50 Q100 70 106 50" />
        </g>
      ))}
      <circle cx="100" cy="100" r="20" />
      <circle cx="100" cy="100" r="35" />
      <circle cx="100" cy="100" r="60" />
      <circle cx="100" cy="100" r="80" />
    </svg>
  );
}
