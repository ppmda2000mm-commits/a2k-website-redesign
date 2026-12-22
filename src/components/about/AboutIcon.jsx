import {
  Star,
  BriefcaseBusiness,
  BadgeCheck,
  Laptop,
  Coins,
  Users,
  UserRoundCheck,
  Heart,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

const aboutIcons = {
  star: Star,
  briefcase: BriefcaseBusiness,
  quality: BadgeCheck,
  laptop: Laptop,
  value: Coins,
  team: Users,
  customer: UserRoundCheck,
  passion: Heart,
  responsibility: ShieldCheck,
  entrepreneurship: Lightbulb,
};

export default function AboutIcon({ name, className = "" }) {
  const Icon = aboutIcons[name];
  return (
    <Icon
      className={`about-icon ${className}`}
      size={36}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
