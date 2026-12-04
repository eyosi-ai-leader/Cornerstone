// Joins class names and skips empty ones
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// true when a value is real (not a "[YOUR PHONE]" placeholder)
export const isFilled = (v) => Boolean(v) && !String(v).startsWith("[");