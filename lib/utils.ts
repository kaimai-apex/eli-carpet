import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhone(phone: string): string {
  return phone;
}

export function telLink(phoneRaw: string): string {
  return `tel:+1${phoneRaw}`;
}
