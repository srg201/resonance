import {
  AudioLines,
  Headphones,
  Home,
  LayoutGrid,
  Settings,
  Volume2,
  type LucideIcon,
} from "lucide-react";

// Actions need hooks (e.g. Clerk), so constants name them and the sidebar runs them.
export type NavAction = "open-organization-profile";

export interface NavItem {
  title: string;
  icon: LucideIcon;
  url?: string;
  action?: NavAction;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Explore voices", url: "/voices", icon: LayoutGrid },
  { title: "Text to speech", url: "/text-to-speech", icon: AudioLines },
  { title: "Voice cloning", icon: Volume2 },
];

export const OTHER_NAV_ITEMS: NavItem[] = [
  { title: "Settings", icon: Settings, action: "open-organization-profile" },
  { title: "Help and support", url: "mailto:support@resonance.com", icon: Headphones },
];
