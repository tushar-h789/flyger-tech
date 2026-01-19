import {
  MousePointerClick,
  Smartphone,
  Zap,
  Layers,
  Palette,
  Repeat2,
  Sparkles,
  User,
  GitBranch,
  Box,
  CheckCircle2,
  Touchpad,
  Target,
  Wrench,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

// Map icon string names to Lucide icon components
export const iconMap: Record<string, LucideIcon> = {
  MousePointerClick,
  Smartphone,
  Zap,
  Layers,
  Palette,
  Repeat2,
  Sparkles,
  User,
  GitBranch,
  Components: Box, // Map "Components" to Box icon
  CheckCircle2,
  Touchpad,
  Target,
  Wrench,
  BarChart3,
};

// Helper function to get icon component from string
export function getIcon(iconName: string): LucideIcon {
  const Icon = iconMap[iconName];
  if (!Icon) {
    // Fallback to a default icon if not found
    console.warn(
      `Icon "${iconName}" not found in iconMap, using Zap as fallback`
    );
    return iconMap.Zap || Zap;
  }
  return Icon;
}
