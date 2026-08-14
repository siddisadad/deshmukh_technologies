import {
  Bot,
  Boxes,
  Building2,
  Check,
  Cloud,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  LayoutDashboard,
  Palette,
  PanelRight,
  Receipt,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  cpu: Cpu,
  globe: Globe,
  smartphone: Smartphone,
  palette: Palette,
  cloud: Cloud,
  sparkles: Sparkles,
  "layout-dashboard": LayoutDashboard,
  users: Users,
  boxes: Boxes,
  warehouse: Warehouse,
  receipt: Receipt,
  "panel-right": PanelRight,
  workflow: Workflow,
  bot: Bot,
  factory: Factory,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  landmark: Landmark,
  truck: Truck,
  "building-2": Building2,
  rocket: Rocket,
};

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Glyph = icons[name] ?? Check;
  return <Glyph className={className} aria-hidden="true" />;
}
