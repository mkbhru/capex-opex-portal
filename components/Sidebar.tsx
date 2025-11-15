"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, DollarSign, Brain, Home } from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: Home,
  },
  {
    name: "SOP Guidelines",
    href: "/sop-guidelines",
    icon: FileText,
  },
  {
    name: "Capex/Opex Expenditure",
    href: "/expenditure",
    icon: DollarSign,
  },
  {
    name: "AI TAR Evaluation",
    href: "/ai-tar-evaluation",
    icon: Brain,
  },
];

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed left-0 top-16 bottom-0 w-64 bg-slate-50 border-r border-slate-200 shadow-sm transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-slate-700 text-white"
                      : "text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
