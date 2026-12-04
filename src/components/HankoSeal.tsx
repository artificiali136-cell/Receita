interface HankoSealProps {
  className?: string;
}

export function HankoSeal({ className = 'w-12 h-12' }: HankoSealProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="8"
        stroke="#B83B2E"
        strokeWidth="2.5"
      />
      <rect
        x="9"
        y="9"
        width="46"
        height="46"
        rx="4"
        stroke="#B83B2E"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <text
        x="32"
        y="30"
        textAnchor="middle"
        fill="#B83B2E"
        fontSize="15"
        fontWeight="600"
        fontFamily="Cormorant Garamond, Georgia, serif"
        letterSpacing="1.5"
      >
        REINA
      </text>
      <line x1="16" y1="35" x2="48" y2="35" stroke="#B83B2E" strokeWidth="1" strokeOpacity="0.6" />
      <text
        x="32"
        y="48"
        textAnchor="middle"
        fill="#B83B2E"
        fontSize="11"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="2"
      >
        60
      </text>
    </svg>
  );
}
