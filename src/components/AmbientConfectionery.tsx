interface WaveDividerProps {
  fill: string;
  flip?: boolean;
  className?: string;
}

export function ButtercreamWave({ fill, flip = false, className = '' }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-16"
      >
        <path
          d="M0 32C120 76 240 84 360 54C480 24 600 4 720 34C840 64 960 92 1080 64C1200 36 1320 12 1440 42V96H0V32Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function FloatingCherryMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 12C33 20 27 28 22 36M36 12C40 20 44 28 45 36"
        stroke="#6F8C4F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 12C41 8 49 8 53 12C48 16 41 16 36 12Z"
        fill="#C8D8B0"
        stroke="#60453D"
        strokeWidth="1.4"
      />
      <circle cx="21" cy="43" r="10.5" fill="#C83D52" />
      <circle cx="17.5" cy="39.5" r="2.6" fill="#FBE0E5" opacity="0.8" />
      <circle cx="44" cy="44" r="9.5" fill="#C83D52" />
      <circle cx="41" cy="40.8" r="2.3" fill="#FBE0E5" opacity="0.8" />
    </svg>
  );
}

export function SugarStarMotif({
  color = '#F6DE9C',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 2L24.2 15.8L38 20L24.2 24.2L20 38L15.8 24.2L2 20L15.8 15.8L20 2Z"
        fill={color}
      />
    </svg>
  );
}

export function SatinRibbonSweep({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M-20 130C90 30 210 155 320 72C420 -4 510 120 620 48"
        stroke="#F6B5C5"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M-10 144C100 44 220 166 330 84C430 8 520 132 630 60"
        stroke="#C83D52"
        strokeWidth="2.2"
        strokeDasharray="6 10"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}
