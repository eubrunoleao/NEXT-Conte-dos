"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Bell, LayoutDashboard, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Link } from "@/components/ui/link";

export function TopNav() {
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  function handleSignOut() {
    const supabase = createClient();
    supabase.auth.signOut().then(() => {
      window.location.href = "/login";
    });
  }

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Concursos", href: "/concursos" },
    { name: "Disciplinas", href: "/disciplinas" },
    { name: "Biblioteca", href: "/biblioteca" },
    { name: "Questões", href: "/questoes" },
    { name: "Simulados", href: "/simulados" },
    { name: "Planejamento", href: "/planejamento" },
    { name: "Anotações", href: "/anotacoes" },
    { name: "Estatísticas", href: "/estatisticas" },
    { name: "Configurações", href: "/configuracoes" },
  ];

  return (
    <div className="sticky top-0 z-20 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur px-4 lg:px-6">
      <div className="flex-1 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-primary font-bold tracking-tight">
            <span className="text-lg">Concursos</span>
          </div>
        </div>

        <div className="ml-4 flex items-center gap-2">
          <ThemeToggle />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Perfil do usuário">
                <User className="h-5 w-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-48">
              <div className="p-4">
                {user ? (
                  <>
                    <p className="text-sm font-medium">{user.email}</p>
                    <p className="text-xs text-muted-foreground truncate" title={user.email}>
                      {user.email}
                    </p>
                    <Button onClick={handleSignOut} className="w-full mt-3" variant="destructive">
                      Sair
                    </Button>
                  </>
                ) : (
                  <Button asChild className="w-full">
                    <Link href="/login">Entrar</Link>
                  </Button>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}
