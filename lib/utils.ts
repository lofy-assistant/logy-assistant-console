import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Derive up to two uppercase initials from a display name. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/** Resolve a safe internal redirect path from a query param value. */
export function getSafeRedirectPath(redirect: string | null | undefined): string {
  if (!redirect) return "/dashboard/"

  try {
    const decoded = decodeURIComponent(redirect)
    if (decoded.startsWith("/") && !decoded.startsWith("//")) {
      return decoded
    }
  } catch {
    // Fall through to default
  }

  return "/dashboard/"
}
