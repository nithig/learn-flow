import {
  Code2,
  Rocket,
  Layers,
  FileCode,
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  BarChart3,
  TrendingUp,
  Settings,
  Clock,
  CheckCircle2,
  Award,
  ArrowUpRight,
  Flame,
  Zap,
  Star,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Rocket,
  Layers,
  FileCode,
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  BarChart3,
  TrendingUp,
  Settings,
  Clock,
  CheckCircle2,
  Award,
  ArrowUpRight,
  Flame,
  Zap,
  Star,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}
