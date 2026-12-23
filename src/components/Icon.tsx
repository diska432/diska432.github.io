type IconName = "copy" | "check" | "arrow" | "sun" | "moon";

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className = "icon" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "copy" && (
        <>
          <rect x="9" y="9" width="11" height="11" />
          <path d="M5 15V5h10" />
        </>
      )}
      {name === "check" && <path d="M5 12.5 9.5 17 19 7" />}
      {name === "arrow" && <path d="M6 18 18 6M9 6h9v9" />}
      {name === "moon" && <path d="M15.5 4.2A7.5 7.5 0 1 0 19.8 15 6 6 0 0 1 15.5 4.2Z" />}
      {name === "sun" && (
        <>
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1" />
        </>
      )}
    </svg>
  );
}
