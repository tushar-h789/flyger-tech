import {
  Eye,
  Users,
  Sparkles,
  BarChart3,
  MessagesSquare,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Feature } from "./feature-card";

export const features: Feature[] = [
  {
    title: "User-centric Core",
    description:
      "People are first, always. We immerse ourselves in your users' perspectives, shaping designs that resonate and drive meaningful interactions.",
    icon: Eye,
    color: "#3B82F6",
    gradient: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "Expert Team",
    description:
      "Our skilled designers bring diverse expertise, ensuring a holistic approach to every project for superior results.",
    icon: Users,
    color: "#10B981",
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    title: "Strategic Innovation",
    description:
      "We don't merely follow trends; rather, we help to define them. Our designs are driven by insights, which results in experiences that have an impact.",
    icon: Sparkles,
    color: "#8B5CF6",
    gradient: "from-violet-500/20 to-violet-500/5",
  },
  {
    title: "Data-Driven Decisions",
    description:
      "Our approach combines creativity with insights, using user data to refine designs that are not only appealing but also effective.",
    icon: BarChart3,
    color: "#F59E0B",
    gradient: "from-amber-500/20 to-amber-500/5",
  },
  {
    title: "Transparent Process",
    description:
      "Our open communication ensures you're informed every step, fostering trust and confidence in the design journey.",
    icon: MessagesSquare,
    color: "#EC4899",
    gradient: "from-pink-500/20 to-pink-500/5",
  },
  {
    title: "Responsive Agility",
    description:
      "Our flexible structure allows us to adapt swiftly, ensuring your designs remain responsive to changing user needs.",
    icon: Zap,
    color: "#06B6D4",
    gradient: "from-cyan-500/20 to-cyan-500/5",
  },
];

export const stats = [
  { value: "99%", label: "Client Satisfaction" },
  { value: "200+", label: "Projects Delivered" },
];
