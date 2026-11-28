import type { SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}

const baseProps = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

/** 1. Maneki-neko raising its RIGHT paw (viewer's left side) to invite wealth (金運) */
export function ManekiNekoIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      {/* Raised RIGHT paw (viewer's left) */}
      <path d="M5.5 11.5V6.8a1.7 1.7 0 0 1 3.4 0v2.4" stroke="currentColor" />
      <path d="M6.4 7.4h1.6" stroke="#C82829" strokeWidth="1.4" />
      {/* Ears */}
      <path d="M8.8 9.2L8.2 5.4l3 2" stroke="currentColor" />
      <path d="M16.2 9.2l.6-3.8-3 2" stroke="currentColor" />
      {/* Head & Body */}
      <path d="M7.5 11.5c0-2.6 2.2-4.3 5-4.3s5 1.7 5 4.3c0 1.3-.4 2.4-1.2 3.1.9 1.1 1.4 2.5 1.4 4.1 0 1.4-.9 2.3-2.5 2.3H9.2c-1.7 0-2.7-.9-2.7-2.4 0-1.6.6-3 1.4-4" stroke="currentColor" />
      {/* Collar & gold bell */}
      <path d="M8.8 14.3c1.2.7 6.2.7 7.4 0" stroke="#C82829" strokeWidth="2" />
      <circle cx="12.5" cy="15.3" r="1.2" fill="#C68B00" stroke="currentColor" strokeWidth="1.2" />
      {/* Koban gold coin held by left paw */}
      <rect x="12.3" y="16.5" width="3.6" height="4.2" rx="1.5" fill="#FDF5E1" stroke="#C68B00" strokeWidth="1.4" />
      {/* Eyes & smile */}
      <path d="M10.3 10.6c.3-.4.9-.4 1.2 0M13.6 10.6c.3-.4.9-.4 1.2 0" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11.7 12.2c.4.4 1.2.4 1.6 0" stroke="#C82829" strokeWidth="1.4" />
    </svg>
  );
}

/** 2. Torii Gate (鳥居) */
export function ToriiIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M3 6.2c4.5 1.4 13.5 1.4 18 0" stroke="#C82829" strokeWidth="2.2" />
      <path d="M4.5 10.2h15" stroke="#C82829" strokeWidth="1.8" />
      <path d="M12 7.2v3" stroke="#C68B00" strokeWidth="2" />
      <path d="M7.5 7.4V21M16.5 7.4V21" stroke="currentColor" strokeWidth="2" />
      <path d="M5.5 21h4M14.5 21h4" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** 3. Daruma Doll (だるま) — supports 1-eye (wish) or 2-eyes (fulfilled) */
export function DarumaIcon({ size = 24, eyes = 1, ...rest }: IconProps & { eyes?: 1 | 2 }) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 3.5c4.7 0 8 3.2 8 8.3 0 4.8-3 8.7-8 8.7s-8-3.9-8-8.7c0-5.1 3.3-8.3 8-8.3z" stroke="#C82829" fill="#FCEBEC" fillOpacity="0.4" />
      <path d="M7.6 11.4c0-2.4 1.9-3.9 4.4-3.9s4.4 1.5 4.4 3.9c0 1.7-1.6 2.7-4.4 2.7s-4.4-1-4.4-2.7z" fill="#FFFDF9" stroke="currentColor" />
      {/* Brows */}
      <path d="M9 9.2c.6-.5 1.4-.5 2 0M13 9.2c.6-.5 1.4-.5 2 0" stroke="currentColor" strokeWidth="1.5" />
      {/* Left eye (viewer's right) filled first traditionally */}
      <circle cx="9.9" cy="11.2" r="1.15" stroke="currentColor" fill={eyes === 2 ? 'currentColor' : 'none'} />
      <circle cx="14.1" cy="11.2" r="1.15" stroke="currentColor" fill="currentColor" />
      {/* Gold stripes */}
      <path d="M9.5 16.8v1.7M12 16.4v2.3M14.5 16.8v1.7" stroke="#C68B00" strokeWidth="1.6" />
    </svg>
  );
}

/** 4. Uchide-no-kozuchi (打ち出の小槌 — Daikokuten's Golden Mallet) */
export function UchideMalletIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M7.5 16.5L13 11" stroke="currentColor" strokeWidth="2.2" />
      <path d="M5.5 18.5l2-2c-.7-1-.6-2.1.3-2.9l1.2 1.2" stroke="#C68B00" />
      <ellipse cx="14.5" cy="9.5" rx="5.2" ry="3.8" transform="rotate(-45 14.5 9.5)" fill="#FDF5E1" stroke="#C68B00" strokeWidth="1.8" />
      <circle cx="11.8" cy="6.8" r="1.8" fill="#C82829" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 11l2.2 2.2M4.5 19.5c.8.8 2 .8 2.8 0" stroke="currentColor" />
      <path d="M19.5 4.5l.8-.8M20.8 8.2h1.2M15.8 3.2V2" stroke="#C68B00" strokeWidth="1.5" />
    </svg>
  );
}

/** 5. Red Sea Bream / Tai (鯛 — Ebisu's Fortune Fish) */
export function RedTaiIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M4 12.5c2.2-4.2 6.8-6 11-4.5 1.8.6 3.1 1.7 4 3.2L21.5 9v7l-2.5-2.2c-.9 1.6-2.3 2.7-4.2 3.2-4.2 1.1-8.5-.6-10.8-4.5z" fill="#FCEBEC" stroke="#C82829" />
      <circle cx="8.2" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <path d="M11 9.5c.8 1.6.8 4 0 5.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13.8 10.6c.5.9.5 2.4 0 3.3M16 11.2c.4.6.4 1.5 0 2.1" stroke="#C68B00" strokeWidth="1.4" />
    </svg>
  );
}

/** 6. Go-en 5-Yen Coin (五円玉 — Karmic Connection) */
export function GoEnCoinIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <circle cx="12" cy="12" r="9" fill="#FDF5E1" stroke="#C68B00" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.7" fill="#FAF7F2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.8 10c.6-2 2.2-3.4 4.2-3.7M17.2 14c-.6 2-2.2 3.4-4.2 3.7" stroke="#C82829" strokeWidth="1.4" />
      <path d="M8.5 16.5c1.1.8 2.3 1.2 3.5 1.2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/** 7. Sensu Folding Fan (扇子 — Expanding Fortune) */
export function SensuFanIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 19L3.5 10.5a12 12 0 0 1 17 0L12 19z" fill="#FDF5E1" stroke="currentColor" />
      <path d="M6.8 9.2a7.5 7.5 0 0 1 10.4 0" stroke="#C82829" strokeWidth="1.6" />
      <path d="M12 19V7M12 19l-4.2-9.5M12 19l4.2-9.5" stroke="#C68B00" strokeWidth="1.3" />
      <circle cx="12" cy="19" r="1.2" fill="#C82829" stroke="none" />
    </svg>
  );
}

/** 8. Noshi Mizuhiki Celebration Envelope (のし袋) */
export function NoshiEnvelopeIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="5" y="3" width="14" height="18" rx="2" fill="#FFFDF9" stroke="currentColor" />
      <path d="M5 12h14" stroke="#C82829" strokeWidth="2" />
      <path d="M9.5 12c0-1.6 1.1-2.5 2.5-2.5s2.5.9 2.5 2.5-1.1 2.5-2.5 2.5-2.5-.9-2.5-2.5z" stroke="#C68B00" strokeWidth="1.5" />
      <path d="M14.5 5.2l2.5 2.5-1.2 2.2-2.2-1.2z" fill="#FCEBEC" stroke="#C82829" strokeWidth="1.3" />
    </svg>
  );
}

/** 9. Eho Fortune Compass (恵方コンパス) */
export function EhoCompassIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke="#C68B00" strokeWidth="1.5" />
      <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="#FCEBEC" stroke="#C82829" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 10. Omikuji Fortune Cylinder (おみくじ筒) */
export function OmikujiBoxIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M8.5 7.5L12 5.5l3.5 2v11.5L12 21l-3.5-2V7.5z" fill="#FDF5E1" stroke="currentColor" />
      <path d="M12 5.5V2.2" stroke="#C82829" strokeWidth="2.2" />
      <path d="M8.5 10.5L12 12.2l3.5-1.7" stroke="#C68B00" />
      <path d="M12 12.2V21" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** 11. Renban Consecutive Ticket Pack (連番) */
export function TicketRenbanIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="3" y="6" width="14" height="10" rx="2" fill="#FFFDF9" stroke="currentColor" />
      <rect x="7" y="9" width="14" height="10" rx="2" fill="#FDF5E1" stroke="#C68B00" />
      <path d="M11 12.5h6M11 15.5h4" stroke="#C82829" strokeWidth="1.6" />
    </svg>
  );
}

/** 12. Bara Individual Mixed Tickets (バラ) */
export function TicketBaraIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="4" y="6" width="11" height="14" rx="1.8" transform="rotate(-8 9.5 13)" fill="#FFFDF9" stroke="currentColor" />
      <rect x="9.5" y="5" width="11" height="14" rx="1.8" transform="rotate(9 15 12)" fill="#FCEBEC" stroke="#C82829" />
      <path d="M13 10.5l4 .7M12.5 13.5l3 .5" stroke="#C68B00" strokeWidth="1.6" />
    </svg>
  );
}

/** 13. Personal Ticket Vault (マイ宝くじ箱) */
export function TicketVaultIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="3.5" y="6" width="17" height="14" rx="2.5" fill="#FFFDF9" stroke="currentColor" />
      <path d="M3.5 10.5h17" stroke="#C82829" strokeWidth="1.75" />
      <path d="M9.5 10.5v2.2a2.5 2.5 0 0 0 5 0v-2.2" stroke="#C68B00" strokeWidth="1.8" />
      <path d="M7 6V4.5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 4.5V6" stroke="currentColor" />
    </svg>
  );
}

/** 14. Lucky Day Star / Ichiryū Manbaibi Rice Sprout (吉日) */
export function LuckyDayStarIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 3l2.2 5.4L20 10.2l-4.5 3.6 1.5 5.7L12 16.3 7 19.5l1.5-5.7L4 10.2l5.8-1.8L12 3z" fill="#FDF5E1" stroke="#C68B00" />
      <circle cx="12" cy="12" r="2" fill="#C82829" stroke="none" />
    </svg>
  );
}

/** 15. Fujoju Caution Warning (不成就日注意) */
export function WarningFujojuIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 3.5L21 19.5H3L12 3.5z" fill="#FFF3E0" stroke="#C82829" />
      <path d="M12 9.5v4.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="16.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 16. Booth Map Pin (売り場ピン) */
export function BoothPinIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 15.3 12 21 12 21z" fill="#FCEBEC" stroke="#C82829" />
      <circle cx="12" cy="9.8" r="2.5" fill="#FDF5E1" stroke="#C68B00" strokeWidth="1.6" />
    </svg>
  );
}

/** 17. Sacred Booth Crown (高額当せん聖地) */
export function SacredBoothCrownIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M3.5 17.5l1.5-9 4.5 4L12 6l2.5 6.5 4.5-4 1.5 9h-17z" fill="#FDF5E1" stroke="#C68B00" />
      <path d="M4.5 20h15" stroke="#C82829" strokeWidth="2" />
    </svg>
  );
}

/** 18. Chi-Square Statistical Bars (統計チャート) */
export function ChiSquareChartIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M3.5 19.5h17" stroke="currentColor" />
      <rect x="5" y="12" width="3" height="7.5" rx="0.8" fill="#EAF1F8" stroke="#1E4068" />
      <rect x="10.5" y="7" width="3" height="12.5" rx="0.8" fill="#FDF5E1" stroke="#C68B00" />
      <rect x="16" y="10" width="3" height="9.5" rx="0.8" fill="#FCEBEC" stroke="#C82829" />
      <path d="M5 8.5c2.5-3.2 5-4 7-4s4.5.8 7 4" stroke="currentColor" strokeDasharray="2 2" strokeWidth="1.4" />
    </svg>
  );
}

/** 19. Monte Carlo Probability Lab Dice (シミュレーション) */
export function DiceSimIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="4" y="4" width="16" height="16" rx="3.5" fill="#FFFDF9" stroke="currentColor" />
      <circle cx="8.5" cy="8.5" r="1.2" fill="#C82829" stroke="none" />
      <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.35" fill="#C68B00" stroke="none" />
      <circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="15.5" r="1.2" fill="#C82829" stroke="none" />
    </svg>
  );
}

/** 20. Point-and-Speak Counter Card (指さし会話カード) */
export function SpeechCardIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8A2.5 2.5 0 0 1 17.5 17H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-8z" fill="#FFFDF9" stroke="currentColor" />
      <path d="M8 9h8M8 12.5h5" stroke="#C82829" strokeWidth="1.75" />
      <circle cx="16" cy="12.5" r="1" fill="#C68B00" stroke="none" />
    </svg>
  );
}

/** 21. Lucky Calendar .ICS Export (カレンダー) */
export function CalendarIcsIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="#FFFDF9" stroke="currentColor" />
      <path d="M3.5 9.5h17" stroke="#C82829" />
      <path d="M8 3.2v3.2M16 3.2v3.2" stroke="currentColor" />
      <circle cx="12" cy="14.5" r="2.2" fill="#FDF5E1" stroke="#C68B00" />
    </svg>
  );
}

/** 22. Social Omikuji 9:16 Share Card (おみくじ共有) */
export function ShareCardIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.2" fill="#FDF5E1" stroke="currentColor" />
      <path d="M12 7v7M9.3 9.7L12 7l2.7 2.7" stroke="#C82829" strokeWidth="1.8" />
      <path d="M9.5 17h5" stroke="#C68B00" strokeWidth="1.6" />
    </svg>
  );
}

/** 23. Japanese Story Scroll (実話巻物) */
export function StoryScrollIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M6 4.5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6" stroke="currentColor" fill="#FFFDF9" />
      <rect x="4" y="4" width="3.2" height="16" rx="1.6" fill="#FCEBEC" stroke="#C82829" />
      <path d="M10.5 8.5h6M10.5 12h6M10.5 15.5h4" stroke="#C68B00" strokeWidth="1.6" />
    </svg>
  );
}

/** 24. Disclaimer & Legal Shield (免責・法令遵守) */
export function ShieldDisclaimerIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.1-7.5 9.5-4.4-1.4-7.5-4.9-7.5-9.5V6L12 3z" fill="#EAF1F8" stroke="#1E4068" />
      <path d="M12 8.2v4.6" stroke="#C82829" strokeWidth="1.9" />
      <circle cx="12" cy="15.8" r="1" fill="#1E4068" stroke="none" />
    </svg>
  );
}

/* --- Compact Custom Utility Icons (matching exact 1.75px Sumi stroke language) --- */

export function SearchBrushIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" />
      <path d="M15.6 15.6L20 20" stroke="#C82829" strokeWidth="2" />
    </svg>
  );
}

export function LocateCrosshairIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <circle cx="12" cy="12" r="5.5" stroke="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="#C82829" stroke="none" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" stroke="currentColor" />
    </svg>
  );
}

export function CloseCrossIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ArrowOutIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" />
    </svg>
  );
}

export function CheckSealIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <circle cx="12" cy="12" r="8.5" stroke="#1D6B4F" fill="#E8F5EF" />
      <path d="M8.5 12.2l2.3 2.4 4.8-5.1" stroke="#1D6B4F" strokeWidth="2" />
    </svg>
  );
}

export function SpeakerWaveIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M5 10v4h3.5l4.5 3.5v-11L8.5 10H5z" fill="#FDF5E1" stroke="currentColor" />
      <path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.3 7.2a6.8 6.8 0 0 1 0 9.6" stroke="#C82829" />
    </svg>
  );
}

export function TrashBinIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M5 7h14M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M7 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 0 1.5-1.5L17 7" stroke="currentColor" />
    </svg>
  );
}

export function MenuLinesIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest}>
      <path d="M4 7h16M4 12h12M4 17h16" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="19" cy="12" r="1.1" fill="#C82829" stroke="none" />
    </svg>
  );
}
