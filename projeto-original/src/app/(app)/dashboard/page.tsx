"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Book,
  Calendar,
  Clock,
  ListChecks,
  Target,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: string;
  trendPositive?: boolean;
}

function StatCard({ title, value, subtitle, icon, trend, trendPositive }: StatCardProps) {
  const Icon = icon;
  return (
    <Card className="rounded-xl border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </CardContent>
      {trend !== undefined && (
        <CardFooter className="pt-0">
          <div className="flex items-center gap-1">
            <Badge variant={trendPositive ? "default" : "destructive"} className="text-xs px-2 py-1">
              {trendPositive ? <TrendingUp className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
              {trend}
            </Badge>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    horasDia: 0,
    horasSemana: 0,
    metaDiaria: 2,
    metaSemanal: 14,
    disciplinasAndamento: 0,
    progressoGeral: 0,
    taxaAcertos: 0,
    questoesRespondidas: 0,
    revisoesPendentes: 0,
    proximasAtividades: 0,
  });

  useEffect(() => {
    const supabase = createClient();
    // Buscar dados reais do Supabase quando as tabelas existirem
    const carregarStats = async () => {
      try {
        const hoje = new Date().toISOString().split("T")[0];
        const inicioSemana = new Date();
        inicioSemana.setDate(inicioSemana.getDate() - 7);
        const inicioSemanaStr = inicioSemana.toISOString().split("T")[0];

        // Sessões de estudo
        const { data: sessoes } = await supabase
          .from("sessoes_estudo")
          .select("duracao_min, data");

        if (sessoes) {
          const horasDia = sessoes
            .filter((s) => s.data === hoje)
            .reduce((acc, s) => acc + (s.duracao_min || 0), 0) / 60;
          const horasSemana = sessoes
            .filter((s) => s.data >= inicioSemanaStr)
            .reduce((acc, s) => acc + (s.duracao_min || 0), 0) / 60;

          setStats((prev) => ({ ...prev, horasDia, horasSemana }));
        }

        // Questões respondidas e acertos
        const { data: respostas } = await supabase
          .from("respostas_questoes")
          .select("correta");

        if (respostas) {
          const total = respostas.length;
          const acertos = respostas.filter((r) => r.correta).length;
          setStats((prev) => ({
            ...prev,
            questoesRespondidas: total,
            taxaAcertos: total > 0 ? Math.round((acertos / total) * 100) : 0,
          }));
        }

        // Revisões pendentes
        const { data: revisoes } = await supabase
          .from("revisoes")
          .select("concluida, data_revisao")
          .eq("concluida", false);

        if (revisoes) {
          setStats((prev) => ({ ...prev, revisoesPendentes: revisoes.length }));
        }
      } catch {
        // Banco ainda não configurado - mantém zeros
      }
    };

    carregarStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Acompanhe o andamento dos seus estudos
          </p>
        </div>
      </div>

      <Separator />

      {/* Linha 1 - Horas e metas */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard
          title="Horas hoje"
          value={stats.horasDia.toFixed(1)}
          subtitle="de estudo registradas"
          icon={Clock}
        />
        <StatCard
          title="Horas na semana"
          value={stats.horasSemana.toFixed(1)}
          subtitle="últimos 7 dias"
          icon={Clock}
          trend="+0h"
          trendPositive
        />
        <StatCard
          title="Meta diária"
          value={`${stats.metaDiaria}h`}
          subtitle="objetivo por dia"
          icon={Target}
        />
        <StatCard
          title="Meta semanal"
          value={`${stats.metaSemanal}h`}
          subtitle="objetivo por semana"
          icon={Target}
        />
        <StatCard
          title="Disciplinas"
          value={stats.disciplinasAndamento}
          subtitle="em andamento"
          icon={Book}
        />
        <StatCard
          title="Progresso geral"
          value={`${stats.progressoGeral}%`}
          subtitle="do conteúdo programático"
          icon={Activity}
        />
      </div>

      {/* Linha 2 - Desempenho e pendências */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard
          title="Taxa de acertos"
          value={`${stats.taxaAcertos}%`}
          subtitle="em questões respondidas"
          icon={ListChecks}
        />
        <StatCard
          title="Questões"
          value={stats.questoesRespondidas}
          subtitle="respondidas no total"
          icon={Activity}
        />
        <StatCard
          title="Revisões pendentes"
          value={stats.revisoesPendentes}
          subtitle="revisão espaçada agendada"
          icon={AlertCircle}
        />
        <StatCard
          title="Próximas atividades"
          value={stats.proximasAtividades}
          subtitle="agendadas"
          icon={Calendar}
        />
      </div>

      <Separator className="mt-4" />

      {/* Histórico recente */}
      <div className="flex flex-col">
        <h2 className="text-lg font-semibold">Histórico recente de estudos</h2>
        <p className="text-sm text-muted-foreground">
          Últimas sessões registradas
        </p>
        <div className="mt-4 rounded-xl border">
          <div className="p-4 text-center text-muted-foreground">
            Nenhuma sessão registrada ainda. Comece registrando suas sessões de
            estudo no Planejamento.
          </div>
        </div>
      </div>
    </div>
  );
}
