import {
  FileText,
  FormInput,
  CreditCard,
  Radio,
  Table2,
  LayoutDashboard,
  CheckSquare,
  Columns3,
  ListOrdered,
  LogIn,
  ShoppingBag,
  ShoppingCart,
  Settings,
  Bell,
  Briefcase,
  HelpCircle,
  Wallet,
  Rocket,
  Plug,
  type LucideIcon,
} from "lucide-react";

export interface Example {
  slug: string;
  title: string;
  description: string;
  category: string;
  icon: LucideIcon;
}

export const examples: Example[] = [
  // Core
  {
    slug: "form",
    icon: FileText,
    title: "Simple Form",
    description: "Restaurant reservation form with two-way data binding and action dispatch.",
    category: "Core",
  },
  {
    slug: "advanced-form",
    icon: FormInput,
    title: "Advanced Form",
    description: "Multi-field profile form with selects, sliders, checkboxes, and validation.",
    category: "Core",
  },
  {
    slug: "cards",
    icon: CreditCard,
    title: "Progressive Cards",
    description: "Product cards that stream in progressively, one at a time.",
    category: "Core",
  },
  {
    slug: "streaming",
    icon: Radio,
    title: "Streaming Updates",
    description: "Weather report that builds progressively through multiple update phases.",
    category: "Core",
  },
  {
    slug: "table",
    icon: Table2,
    title: "Data Table",
    description: "Team directory table with search filtering and department dropdown.",
    category: "Core",
  },
  {
    slug: "dashboard",
    icon: LayoutDashboard,
    title: "Dashboard",
    description: "Analytics dashboard with KPI cards, tabbed views, and settings.",
    category: "Core",
  },
  // Productivity
  {
    slug: "todo-list",
    icon: CheckSquare,
    title: "Todo List",
    description: "Todo list with add, check, and delete actions.",
    category: "Productivity",
  },
  {
    slug: "kanban-board",
    icon: Columns3,
    title: "Kanban Board",
    description: "Kanban board with To Do, In Progress, and Done columns.",
    category: "Productivity",
  },
  // Forms
  {
    slug: "multi-step-form",
    icon: ListOrdered,
    title: "Multi-Step Form",
    description: "Multi-step wizard form with next/back navigation.",
    category: "Forms",
  },
  {
    slug: "login-signup",
    icon: LogIn,
    title: "Login / Signup",
    description: "Login and Signup tabbed form with validation.",
    category: "Forms",
  },
  // E-Commerce
  {
    slug: "product-list",
    icon: ShoppingBag,
    title: "Product List",
    description: "Product grid with category filters and search.",
    category: "E-Commerce",
  },
  {
    slug: "shopping-cart",
    icon: ShoppingCart,
    title: "Shopping Cart",
    description: "Cart with items, quantities, and totals.",
    category: "E-Commerce",
  },
  // App Pages
  {
    slug: "settings",
    icon: Settings,
    title: "Settings",
    description: "Settings page with sections and toggles.",
    category: "App Pages",
  },
  {
    slug: "notifications",
    icon: Bell,
    title: "Notifications",
    description: "Notification list with read/unread states.",
    category: "App Pages",
  },
  {
    slug: "careers",
    icon: Briefcase,
    title: "Careers",
    description: "Job listings page with department filters.",
    category: "App Pages",
  },
  {
    slug: "support",
    icon: HelpCircle,
    title: "Support / FAQ",
    description: "FAQ page with expandable questions and answers.",
    category: "App Pages",
  },
  {
    slug: "payment-methods",
    icon: Wallet,
    title: "Payment Methods",
    description: "Saved payment methods with add and remove.",
    category: "App Pages",
  },
  {
    slug: "onboarding",
    icon: Rocket,
    title: "Onboarding",
    description: "Multi-step onboarding wizard with progress.",
    category: "App Pages",
  },
  {
    slug: "integrations",
    icon: Plug,
    title: "Integrations",
    description: "Settings integrations page with connect/disconnect.",
    category: "App Pages",
  },
];

export const categories = [...new Set(examples.map((e) => e.category))];

export function getExampleBySlug(slug: string): Example | undefined {
  return examples.find((e) => e.slug === slug);
}

export function getExamplesByCategory(category: string): Example[] {
  return examples.filter((e) => e.category === category);
}
