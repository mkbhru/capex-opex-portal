"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, DollarSign, Brain, Home, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: Home,
    adminOnly: false,
  },
  {
    name: "SOP Guidelines",
    href: "/sop-guidelines",
    icon: FileText,
    adminOnly: false,
  },
  {
    name: "Capex/Opex Expenditure",
    href: "/expenditure",
    icon: DollarSign,
    adminOnly: false,
  },
  {
    name: "AI TAR Evaluation",
    href: "/ai-tar-evaluation",
    icon: Brain,
    adminOnly: false,
  },
  {
    name: "Manage Users",
    href: "/admin/users",
    icon: Users,
    adminOnly: true,
  },
];

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();
  const { isAdmin } = useAuth();

  return (
    <aside
      className={`fixed left-0 top-16 bottom-0 bg-slate-50 border-r border-slate-200 shadow-sm transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems
            .filter((item) => !item.adminOnly || isAdmin)
            .map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    title={!isOpen ? item.name : undefined}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-slate-700 text-white"
                        : "text-slate-700 hover:bg-slate-200"
                    } ${!isOpen ? "justify-center" : ""}`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span
                      className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                        isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                      }`}
                    >
                      {item.name}
                    </span>
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
    </aside>
  );
}
