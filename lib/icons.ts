import {
  Baby,
  Brain,
  Compass,
  HeartHandshake,
  HeartPulse,
  Leaf,
  MonitorPlay,
  Music,
  Scale,
  Smile,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  HeartPulse,
  MonitorPlay,
  Brain,
  Leaf,
  Music,
  Sparkles,
  Smile,
  Baby,
  HeartHandshake,
  Users,
  Scale,
  Compass,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || Sparkles;
}
