type ClassValue = string | false | null | undefined | Record<string, boolean>;

export function cx(...parts: ClassValue[]): string {
  const classes: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (typeof part === "string") {
      classes.push(part);
      continue;
    }
    for (const [name, enabled] of Object.entries(part)) {
      if (enabled) classes.push(name);
    }
  }
  return classes.join(" ");
}
