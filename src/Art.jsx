// Original cartoon drawings, made with simple shapes
export function SharingArt() {
  return (
    <svg className="art" viewBox="0 0 320 240" role="img" aria-label="Woman sharing a bag of fresh food">
      <circle cx="170" cy="120" r="115" fill="#ffffff22" />
      <circle cx="160" cy="78" r="50" fill="#1f2a24" />
      <circle cx="205" cy="45" r="22" fill="#1f2a24" />
      <path d="M90 240c0-70 30-108 70-108s70 38 70 108z" fill="#ff9f43" />
      <path d="M110 175q50 25 100 0M100 205q60 28 120 0" stroke="#ffc680" strokeWidth="8" fill="none" />
      <rect x="148" y="112" width="24" height="28" rx="10" fill="#b9744f" />
      <circle cx="160" cy="88" r="38" fill="#c9835b" />
      <path d="M121 82q10-42 52-33 25 8 27 35-35-2-50-22-8 16-29 20z" fill="#1f2a24" />
      <path d="M142 88q5-6 10 0M170 88q5-6 10 0M148 104q12 11 24 0" stroke="#1f2a24" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="198" cy="102" r="5" fill="#fff" />
      <rect x="218" y="132" width="18" height="50" rx="8" fill="#5ec6ff" />
      <circle cx="247" cy="156" r="20" fill="#ff5d5d" />
      <circle cx="274" cy="152" r="18" fill="#2f9e44" />
      <path d="M208 165h88l-8 75h-72z" fill="#e9b872" />
      <path d="M252 214c-30-18-18-38 0-22 18-16 30 4 0 22z" fill="#e8445a" />
      <path d="M112 170q20 55 105 35" stroke="#c9835b" strokeWidth="18" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyPlate() {
  return (
    <svg className="plate" viewBox="0 0 160 120" aria-hidden="true">
      <ellipse cx="80" cy="85" rx="70" ry="25" fill="#d8f3df" />
      <circle cx="80" cy="60" r="42" fill="#fff" stroke="#1fae5b" strokeWidth="6" />
      <path d="M66 52h.1M94 52h.1" stroke="#1f2a24" strokeWidth="8" strokeLinecap="round" />
      <path d="M66 78q14-12 28 0" stroke="#1f2a24" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function FoodBoxArt() {
  const people = [
    { x: 75, y: 82, skin: "#e0a075", shirt: "#e4574c", hair: "#3a2318" },
    { x: 180, y: 62, skin: "#c9835b", shirt: "#4c6fd1", hair: "#241712" },
    { x: 285, y: 82, skin: "#eab08a", shirt: "#f5a623", hair: "#6b3f22" },
  ];
  return (
    <svg className="kids" viewBox="0 0 360 300" role="img" aria-label="Three people filling a donation box with food">
      <rect width="360" height="300" rx="28" fill="#e6f6ea" />
      {people.map((p) => (
        <g key={p.x} transform={`translate(${p.x} ${p.y})`}>
          <path d="M-42 150V75q0-40 42-40t42 40v75z" fill={p.shirt} />
          <circle r="32" fill={p.skin} />
          <path d="M-33 -2q-2-36 33-36t33 36q-22-2-35-20-10 16-31 20z" fill={p.hair} />
          <path d="M-13 0q4-5 8 0M5 0q4-5 8 0M-10 13q10 12 20 0" stroke="#241712" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx="103" cy="172" rx="17" ry="48" fill="#e2a44f" transform="rotate(-18 103 172)" />
      <path d="M96 150l18 6M92 166l18 6M90 182l18 6" stroke="#ffd999" strokeWidth="5" strokeLinecap="round" />
      <circle cx="145" cy="190" r="23" fill="#e8453c" />
      <circle cx="174" cy="176" r="20" fill="#3da35d" />
      <circle cx="191" cy="188" r="18" fill="#2f8f4e" />
      <rect x="210" y="155" width="28" height="55" rx="8" fill="#5ec6ff" />
      <rect x="215" y="145" width="18" height="12" rx="3" fill="#33589e" />
      <path d="M243 205q8-42 35-45 3 30-20 50z" fill="#ff8c32" />
      <path d="M278 160l5-18M278 160l19-10" stroke="#3da35d" strokeWidth="6" strokeLinecap="round" />
      <path d="M70 200h220l-12 85H82z" fill="#d9a05b" />
      <path d="M62 192h236v18H62z" fill="#edbd7c" />
      <text x="180" y="252" textAnchor="middle" fontSize="28" fontWeight="800" fill="#4a2c12">DONATE</text>
      <circle cx="78" cy="220" r="12" fill="#e0a075" />
      <circle cx="282" cy="220" r="12" fill="#eab08a" />
    </svg>
  );
}