import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to conditionally merge Tailwind classes
 * This solves the issue of class conflicts when overriding styles
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
