// Minimalist running wildlife silhouettes for the Jungle Career Trail
export function AnimalIcon({ id, size = 34 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2.2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (id) {
    case 'midcentury':
      // Striding Panther / Big Cat
      return (
        <svg {...common}>
          <path d="M6 34 C12 28, 22 24, 34 25 C41 25, 48 22, 53 19 L58 21 L55 26 C51 28, 46 31, 41 33" />
          <path d="M14 31 L10 47 M20 32 L25 46 M36 33 L34 48 M42 32 L50 45" />
          <path d="M6 34 C3 32, 2 28, 4 24" />
          <circle cx="52" cy="22" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'voice-ai':
      // Soaring Forest Eagle
      return (
        <svg {...common}>
          <path d="M6 26 C18 14, 28 18, 32 32 C36 18, 46 14, 58 26" />
          <path d="M10 30 C19 24, 26 26, 32 36 C38 26, 45 24, 54 30" />
          <path d="M29 34 L32 45 L35 34" />
          <circle cx="32" cy="27" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sih-2025':
      // Running Wolf
      return (
        <svg {...common}>
          <path d="M8 33 L16 26 L36 25 L46 21 L50 15 L53 20 L58 22 L53 28 L44 31 L38 35" />
          <path d="M16 32 L11 47 M22 33 L28 45 M37 34 L33 48 M42 33 L49 46" />
          <path d="M8 33 L4 39" />
        </svg>
      );
    case 'kl-university':
      // Leaping Stag / Deer
      return (
        <svg {...common}>
          <path d="M10 35 C18 28, 28 27, 39 27 L46 20 L54 22 L49 27 L43 32" />
          <path d="M46 20 L48 12 M48 15 L52 13 M44 19 L40 13 M41 15 L37 14" />
          <path d="M16 34 L12 48 M23 33 L29 45 M38 32 L34 48 M43 32 L51 44" />
        </svg>
      );
    default:
      // Swift Fox
      return (
        <svg {...common}>
          <path d="M8 32 C12 29, 17 29, 22 31 L37 29 L46 24 L49 18 L52 24 L57 26 L51 31 L42 34" />
          <path d="M22 33 L18 46 M27 33 L32 45 M38 33 L36 47 M42 33 L48 45" />
          <path d="M8 32 C4 34, 4 38, 9 38 C14 38, 17 35, 19 32" />
        </svg>
      );
  }
}
