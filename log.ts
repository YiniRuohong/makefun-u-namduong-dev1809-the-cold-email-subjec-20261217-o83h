export function label(name: string): string {
  return `[${name}]`;
}

export function formatCount(n: number, noun: string): string {
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}

export function banner(message: string): string {
  return `== ${message} ==`;
}