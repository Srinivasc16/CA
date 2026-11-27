interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 32, className = '' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 block ${className}`}
    >
      <rect x="12" y="12" width="488" height="488" rx="108" fill="#142034" />
      <rect
        x="26"
        y="26"
        width="460"
        height="460"
        rx="94"
        fill="none"
        stroke="#e2d9c8"
        strokeOpacity="0.28"
        strokeWidth="4"
      />
      <rect x="136" y="92" width="240" height="14" rx="7" fill="#c2410c" />
      <path
        d="M 225 198 A 74 88 0 1 0 225 314"
        fill="none"
        stroke="#f4efe6"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <path
        d="M 282 344 L 350 168 L 418 344"
        fill="none"
        stroke="#f4efe6"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 316 294 H 384"
        fill="none"
        stroke="#fb923c"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <rect x="136" y="406" width="240" height="10" rx="5" fill="#fb923c" />
    </svg>
  );
}
