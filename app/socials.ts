import type { IconType } from "react-icons";
import { FaFacebookF, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

// Social links shown in the hero section and the footer
export const socials: { href: string; label: string; icon: IconType }[] = [
  { href: "https://github.com/khinkyaw1011", label: "GitHub", icon: FaGithub },
  { href: "mailto:khintheigar1@gmail.com", label: "Gmail", icon: SiGmail },
  { href: "https://www.facebook.com/theigarkyaw.theigarkyaw", label: "Facebook", icon: FaFacebookF },
];

// Open web links in a new tab, but not mailto: links
export const externalLinkProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
