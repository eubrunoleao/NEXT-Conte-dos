"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Book,
  Library,
  FileType,
  BarChart3,
  Calendar,
  FileText,
  GitBranch,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Concursos", href: "/concursos", icon: Building2 },
  { name: "Disciplinas", href: "/disciplinas", icon: Book },
  { name: "Biblioteca", href: "/biblioteca", icon: Library },
  { name: "Questões", href: "/questoes", icon: FileType },
  { name: "Simulados", href: "/simulados", icon: BarChart3 },
  { name: "Planejamento", href: "/planejamento", icon: Calendar },
  { name: "Anotações", href: "/anotacoes", icon: FileText },
  { name: "Estatísticas", href: "/estatisticas", icon: GitBranch },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 h-screen border-r bg-background transition-all duration-300 w-64 lg:w-64 md:w-64">
      <div className="flex h-full flex-col">
        <div className="flex h-14 items-center justify-between gap-4 border-b bg-background px-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            <span className={cn("font-bold tracking-tight text-lg", collapsed ? "hidden" : "block")}>
              Concursos
            </span>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Alternar sidebar"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex flex-row items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  collapsed ? "justify-center px-2" : ""
                )}
              >
                <Icon className={cn("h-5 w-5 flex-shrink-0", collapsed ? "mx-auto" : "")} />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
