import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Stonewood Architects",
  tagline: "Architecture · interiors · turnkey · Gurugram",
  founder: "Sandeep Kamboj",
  founderRole: "Principal Architect",
  studioAddress: "2778, Sector 46, Gurugram 122001, Haryana, India",
  satelliteAddress: "H-1/15, Sector 82, Vatika, Gurugram",
  phone: "+91 97111 99524",
  phoneHref: "+919711199524",
  phoneAlt: "+91 98910 49017",
  whatsapp: "https://wa.me/919711199524",
  email: "studio@stonewoodarchitects.example",
  ig: "#",
  linkedin: "#",
} as const;
