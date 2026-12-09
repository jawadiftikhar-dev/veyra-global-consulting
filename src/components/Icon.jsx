import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Code2,
  Compass,
  Factory,
  Gauge,
  HeartPulse,
  Landmark,
  Layers,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';

const iconMap = {
  arrow: ArrowUpRight,
  briefcase: Briefcase,
  building: Building2,
  code: Code2,
  compass: Compass,
  factory: Factory,
  gauge: Gauge,
  heartPulse: HeartPulse,
  landmark: Landmark,
  layers: Layers,
  monitor: Monitor,
  shield: ShieldCheck,
  shoppingBag: ShoppingBag,
  sparkles: Sparkles,
  zap: Zap,
};

export function Icon({ name, size = 20, strokeWidth = 1.7, ...props }) {
  const Component = iconMap[name] || ArrowUpRight;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}
