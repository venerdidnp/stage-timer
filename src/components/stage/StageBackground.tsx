import { memo } from 'react';

interface StageBackgroundProps {
  uid: string;
}

export const StageBackground = memo(function StageBackground({ uid }: StageBackgroundProps) {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, display: 'block' }}
    >
      <defs>
        <radialGradient id={`${uid}gradTopRight`} cx="84%" cy="2%" r="42%" fx="86%" fy="0%">
          <stop offset="0%" stopColor="#7ED321" stopOpacity="0.92" />
          <stop offset="38%" stopColor="#8CE02C" stopOpacity="0.52" />
          <stop offset="72%" stopColor="#A8EB55" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}gradBottomLeft`} cx="6%" cy="96%" r="36%" fx="4%" fy="98%">
          <stop offset="0%" stopColor="#7ED321" stopOpacity="0.90" />
          <stop offset="40%" stopColor="#8CE02C" stopOpacity="0.48" />
          <stop offset="74%" stopColor="#A8EB55" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}starFill`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4F097" />
          <stop offset="55%" stopColor="#B9E472" />
          <stop offset="100%" stopColor="#98D251" />
        </linearGradient>

        <linearGradient id={`${uid}starTail`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B5D87F" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#98A7C8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#98A7C8" stopOpacity="0.05" />
        </linearGradient>

        <radialGradient id={`${uid}cloverGrad`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#9CF03A" />
          <stop offset="55%" stopColor="#4CC928" />
          <stop offset="100%" stopColor="#1E9E24" />
        </radialGradient>

        <radialGradient id={`${uid}starburstGrad`} cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#D4F7A6" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#6DD628" stopOpacity="1" />
          <stop offset="100%" stopColor="#229E22" stopOpacity="1" />
        </radialGradient>

        <filter id={`${uid}paperCrumple`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="7" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#FFFFFF" surfaceScale="1.6" result="light">
            <feDistantLight azimuth="45" elevation="62" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="light" mode="multiply" />
        </filter>

        <filter id={`${uid}paperShadow`} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#1e3a18" floodOpacity="0.11" />
        </filter>

        <filter id={`${uid}tapeShadow`} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1f4d18" floodOpacity="0.16" />
        </filter>

        <linearGradient id={`${uid}paperBase`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF8F2" />
          <stop offset="50%" stopColor="#F5F2E9" />
          <stop offset="100%" stopColor="#EDE8DB" />
        </linearGradient>

        <linearGradient id={`${uid}tapeGrad`} x1="0%" y1="0%" x2="100%" y2="15%">
          <stop offset="0%" stopColor="#A8E1A9" />
          <stop offset="48%" stopColor="#98D699" />
          <stop offset="52%" stopColor="#B6EAB7" />
          <stop offset="100%" stopColor="#93D295" />
        </linearGradient>
      </defs>

      <rect width="1920" height="1080" fill="#FFFFFF" />
      <rect width="1920" height="1080" fill={`url(#${uid}gradTopRight)`} />
      <rect width="1920" height="1080" fill={`url(#${uid}gradBottomLeft)`} />

      <g>
        <polygon points="88,280 58,266 -15,435" fill={`url(#${uid}starTail)`} />
        <polygon points="278,242 232,202 -5,465" fill={`url(#${uid}starTail)`} />
        <polygon points="212,424 196,396 22,472" fill={`url(#${uid}starTail)`} />

        <path
          d="M 65,165 L 88,225 L 152,226 L 101,264 L 120,324 L 65,288 L 10,324 L 29,264 L -22,226 L 42,225 Z"
          fill={`url(#${uid}starFill)`}
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        <path
          d="M 332,72 L 368,170 L 472,172 L 389,235 L 420,334 L 332,275 L 244,334 L 275,235 L 192,172 L 296,170 Z"
          fill={`url(#${uid}starFill)`}
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        <path
          d="M 218,342 L 236,390 L 288,391 L 247,422 L 262,472 L 218,442 L 174,472 L 189,422 L 148,391 L 200,390 Z"
          fill={`url(#${uid}starFill)`}
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </g>

      <g transform="translate(1668, 258)">
        <circle cx="-14" cy="-14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="14" cy="-14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="-14" cy="14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="14" cy="14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="0" cy="0" r="6.5" fill="#FFFFFF" opacity="0.92" />
      </g>

      <g transform="translate(248, 886)">
        <circle cx="-14" cy="-14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="14" cy="-14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="-14" cy="14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="14" cy="14" r="15" fill={`url(#${uid}cloverGrad)`} />
        <circle cx="0" cy="0" r="6.5" fill="#FFFFFF" opacity="0.92" />
      </g>

      <g transform="translate(1714, 804)">
        <rect x="-19" y="-142" width="38" height="284" rx="4" fill={`url(#${uid}starburstGrad)`} />
        <rect x="-142" y="-19" width="284" height="38" rx="4" fill={`url(#${uid}starburstGrad)`} />
        <rect
          x="-19"
          y="-142"
          width="38"
          height="284"
          rx="4"
          transform="rotate(45)"
          fill={`url(#${uid}starburstGrad)`}
        />
        <rect
          x="-19"
          y="-142"
          width="38"
          height="284"
          rx="4"
          transform="rotate(-45)"
          fill={`url(#${uid}starburstGrad)`}
        />
        <circle cx="0" cy="0" r="24" fill="#FFFFFF" opacity="0.88" />
      </g>

      <g filter={`url(#${uid}paperShadow)`}>
        <path
          d="
            M 622,318
            Q 642,334 656,318 L 692,318 Q 708,334 724,318 L 760,318 Q 776,334 792,318
            L 828,318 Q 844,334 860,318 L 896,318 Q 912,334 928,318 L 964,318
            Q 980,334 996,318 L 1032,318 Q 1048,334 1064,318 L 1100,318 Q 1116,334 1132,318
            L 1168,318 Q 1184,334 1200,318 L 1236,318 Q 1252,334 1268,318 L 1304,318
            L 1312,375 L 1307,438 L 1315,512 L 1309,595 L 1318,678 L 1311,748 L 1322,796
            L 1240,798 L 1080,796 L 910,799 L 704,798
            L 610,702
            L 612,625 L 606,545 L 613,468 L 608,395 Z"
          fill={`url(#${uid}paperBase)`}
          filter={`url(#${uid}paperCrumple)`}
        />

        <polygon points="610,702 704,702 704,798" fill="#C6E9C8" />
        <polygon points="610,702 704,702 704,798" fill="#1e4d18" opacity="0.06" />
        <line x1="610" y1="702" x2="704" y2="798" stroke="#A6D4A8" strokeWidth="2" />

        <g filter={`url(#${uid}tapeShadow)`} transform="translate(838, 276) rotate(-0.8)">
          <path
            d="M 4,4 L 242,2 L 246,24 L 241,48 L 244,68 L 2,70 L 6,46 L 1,22 Z"
            fill={`url(#${uid}tapeGrad)`}
            opacity="0.93"
          />
          <path d="M 38,68 L 118,28 L 210,66" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.35" />
          <path d="M 85,12 L 155,58" fill="none" stroke="#2d6b28" strokeWidth="1.8" opacity="0.12" />
        </g>
      </g>
    </svg>
  );
});
