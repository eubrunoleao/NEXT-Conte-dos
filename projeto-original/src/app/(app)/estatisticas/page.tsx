"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Pie, PieChart, Cell } from "recharts";
import { TrendingUp, Clock, Activity } from "lucide-react";

const CUSTOM_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function EstatisticasPage() {
  const supabase = createClient();
  const [evolucao, setEvolucao] = useState<{ nome: string; horas: number }[]>([]);
  const [desempenho, setDesempenho] = useState<{ nome: string; acertos: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarEstatisticas();
  }, []);

  async function carregarEstatisticas() {
    try {
      const { data: sessoes } = await supabase
        .from("sessoes_estudo")
        .select("disciplina, duracao_min, data");

      if (sessoes) {
        const porDisciplina: Record<string, number> = {};
        sessoes.forEach((s) => {
          const d = s.disciplina || "Geral";
          porDisciplina[d] = (porDisciplina[d] || 0) + (s.duracao_min || 0);
        });
        setEvolucao(
          Object.entries(porDisciplina).map(([nome, horas]) => ({
            nome,
            horas: Math.round((horas / 60) * 10) / 10,
          }))
        );
      }

      const { data: respostas } = await supabase
        .from("respostas_questoes")
        .select("correta");

      if (respostas) {
        const total = respostas.length;
        const acertos = respostas.filter((r) => r.correta).length;
        setDesempenho([{ nome: "Acertos", acertos }, { nome: "Erros", acertos: total - acertos }]);
      }
    } catch {
      // Banco não configurado ainda
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Estatísticas</h1>
        <p className="text-muted-foreground">
          Análise de desempenho e tempo investido
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Tempo investido</CardTitle>
            <CardDescription>{evolucao.reduce((acc, e) => acc + e.horas, 0).toFixed(1)} h</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">em todas as disciplinas</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Questões respondidas</CardTitle>
            <CardDescription>{desempenho.reduce((acc, d) => acc + d.acertos, 0)}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">histórico de respostas</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Taxa de acertos</CardTitle>
            <CardDescription>
              {desempenho.length > 0
                ? (
                  (desempenho.find((d) => d.nome === "Acertos")?.acertos ||
                    0) /
                  desempenho.reduce((acc, d) => acc + d.acertos, 0) *
                  100
                ).toFixed(1) +
                "%"
                : "—"}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">desempenho geral</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tempo por disciplina</CardTitle>
            <CardDescription>Horas investidas em cada disciplina</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={evolucao}>
                  <XAxis dataKey="nome" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="horas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Desempenho de questões</CardTitle>
            <CardDescription>Acertos vs erros</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={desempenho}
                    dataKey="acertos"
                    nameKey="nome"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    {desempenho.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CUSTOM_COLORS[index % CUSTOM_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
