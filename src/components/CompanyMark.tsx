import type { CSSProperties } from "react";

type CompanyMarkProps = {
  src: string;
  scale?: number;
};

export function CompanyMark({ src, scale = 1 }: CompanyMarkProps) {
  return (
    <span
      className="company-mark"
      style={{ "--mark-scale": String(scale) } as CSSProperties}
      aria-hidden="true"
    >
      <img src={src} alt="" width={120} height={120} decoding="async" />
    </span>
  );
}
