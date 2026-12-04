// Hand-drawn SVG accents: the documentary / field-notebook marks.
// All use currentColor so they inherit the surrounding text color.

export function ArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 120 48" fill="none" aria-hidden="true">
      <path
        d="M4 26c26-6 52-9 92-6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M82 10c6 5 11 8 14 10-5 3-9 7-12 14"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BurstDoodle({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M40 6v16" />
        <path d="M63 12 54 26" />
        <path d="M74 36 59 42" />
        <path d="M17 13l8 14" />
        <path d="M6 37l16 5" />
      </g>
    </svg>
  );
}

export function SquiggleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 140 24" fill="none" aria-hidden="true">
      <path
        d="M3 14c10-9 18 6 28-1s16-9 26-2 18 7 28 0 18-6 24-2"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Corner registration / crop marks drawn around a framed photo. */
export function CropMarks({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <path d="M2 18V2h16M58 18V2H42M2 42v16h16M58 42v16H42" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Big outlined botanical sprig: the hero graphic on the dark CTA band. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 220 260" fill="none" aria-hidden="true">
      <path
        d="M110 250V70"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M110 150c-40 2-68-18-80-54 44-6 72 14 80 54Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M110 120c40 2 68-18 80-54-44-6-72 14-80 54Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M110 196c-32 2-54-14-64-42 36-4 58 12 64 42Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M110 70c0-20 10-36 30-44-2 22-12 38-30 44Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
