import {
  ArrowLeftRight, Award, BadgePercent, Briefcase, CalendarDays, CalendarRange, Cake, Calculator,
  GraduationCap, HeartPulse, Landmark, Percent, Sigma, TrendingUp, Wallet,
} from 'lucide-react';

const ICONS = {
  ArrowLeftRight, Award, BadgePercent, Briefcase, CalendarDays, CalendarRange, Cake, Calculator,
  GraduationCap, HeartPulse, Landmark, Percent, Sigma, TrendingUp, Wallet,
};

/** Decorative icon looked up by key (see lib/categories.js and lib/content). */
export default function Icon({ name, size = 20, ...props }) {
  const Component = ICONS[name] || Calculator;
  return <Component size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" {...props} />;
}
