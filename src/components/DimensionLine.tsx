type DimensionLineProps = {
  label: string;
  width?: string;
};

export function DimensionLine({ label, width = "18rem" }: DimensionLineProps) {
  return (
    <p className="dim" style={{ ["--dim-size" as string]: width }}>
      <span className="dim-label">{label}</span>
    </p>
  );
}
