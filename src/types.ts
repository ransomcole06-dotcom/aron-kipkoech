export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  isAiPowered?: boolean;
}

export type ToolCategory =
  | "whatsapp"
  | "text"
  | "security"
  | "number"
  | "finance"
  | "datetime"
  | "unit"
  | "utility"
  | "chat"
  | "productivity"
  | "fun";

export interface CategoryInfo {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "whatsapp",
    name: "WhatsApp Tools",
    description: "Link generators, formatting utilities, and AI generators for WhatsApp.",
    icon: "MessageSquare",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "text",
    name: "Text Tools",
    description: "Formatters, sorters, counters, and general text processing tools.",
    icon: "Type",
    color: "from-sky-500 to-indigo-600",
  },
  {
    id: "security",
    name: "Password & Security",
    description: "Generators, calculators, encoders/decoders, and secure hashers.",
    icon: "ShieldAlert",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: "number",
    name: "Number Tools",
    description: "Calculators for percentages, tips, discounts, taxes, and loans.",
    icon: "Calculator",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "finance",
    name: "Finance & KES",
    description: "Compound interest, mortgage, salaries (PAYE/SHIF), and currency exchanges.",
    icon: "Coins",
    color: "from-emerald-600 to-green-700",
  },
  {
    id: "datetime",
    name: "Date & Time",
    description: "Age calculations, timers, stopwatches, calendar grids, and timezone conversions.",
    icon: "Calendar",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "unit",
    name: "Unit Conversion",
    description: "Quick conversions for length, weight, temperature, data speed, and area.",
    icon: "Scale",
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "utility",
    name: "Utility Tools",
    description: "Validators, contact formatters, cleaners, and miscellaneous client-side helpers.",
    icon: "Wrench",
    color: "from-teal-500 to-emerald-600",
  },
  {
    id: "chat",
    name: "Chat & Wishes",
    description: "Conversation starters, pickup lines, apology makers, and customized wish cards.",
    icon: "MessageSquareText",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "productivity",
    name: "Productivity",
    description: "Interactive planners, Pomodoro timers, checklists, and durable notebooks.",
    icon: "ClipboardList",
    color: "from-indigo-500 to-blue-600",
  },
  {
    id: "fun",
    name: "Fun & Games",
    description: "Lucky spinners, coin flips, dice roll animations, color pickers, and truth/dare.",
    icon: "Sparkles",
    color: "from-amber-400 to-red-500",
  },
];
