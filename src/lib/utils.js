// Joins class names and skips empty ones
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}