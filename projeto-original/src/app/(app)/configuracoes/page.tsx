"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { FileText, Download, AlertTriangle } from "lucide-react";

export default function ConfiguracoesPage() {
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);
  const [metaDiaria, setMetaDiaria] = useState(2);
  const [metaSemanal, setMetaSemanal] = useState(14);

  useEffect(() => {
    carregarPerfil();
  }, []);

  async function carregarPerfil() {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);

    const { data: profile } = await supabase
      .from("profiles")
      .select("meta_diaria_horas, meta_semanal_horas, tema")
      .eq("id", data.user?.id)
      .single();

    if (profile) {
      setMetaDiaria(profile.meta_diaria_horas || 2);
      setMetaSemanal(profile.meta_semanal_horas || 14);
    }
  }

  async function salvarMetas() {
    if (!user) return;
    await supabase.from("profiles").upsert({
      id: user.id,
      meta_diaria_horas: metaDiaria,
      meta_semanal_horas: metaSemanal,
    });
    alert("Metas salvas com sucesso.");
  }

  async function exportarDados() {
    // Exporta todos os dados do usuário como JSON
    const tabelas = [
      "concursos",
      "disciplinas",
      "topicos",
      "subtopicos",
      "materiais",
      "sessoes_estudo",
      "questoes",
      "respostas_questoes",
      "simulados",
      "questoes_simulado",
      "revisoes",
      "notas",
    ];

    const dados: Record<string, any> = {};

    for (const tabela of tabelas) {
      try {
        const { data } = await supabase.from(tabela).select("*");
        dados[tabela] = data || [];
      } catch {
        dados[tabela] = [];
      }
    }

    const blob = new Blob([JSON.stringify(dados, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-concurso-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">
          Gerencie sua conta, metas e dados da plataforma
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Perfil</CardTitle>
          <CardDescription>
            Informações da sua conta
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {user ? (
            <>
              <div className="space-y-2">
                <Label>E-mail</Label>
                <Input value={user.email} readOnly />
              </div>
              <div className="space-y-2">
                <Label>ID do usuário</Label>
                <Input value={user.id} readOnly className="text-xs" />
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">Carregando perfil...</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Metas de estudo</CardTitle>
          <CardDescription>
            Defina suas metas diárias e semanais de horas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Meta diária (horas)</Label>
            <Input
              type="number"
              value={metaDiaria}
              onChange={(e) => setMetaDiaria(Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label>Meta semanal (horas)</Label>
            <Input
              type="number"
              value={metaSemanal}
              onChange={(e) => setMetaSemanal(Number(e.target.value) || 0)}
            />
          </div>
          <Button onClick={salvarMetas} className="w-auto">
            Salvar metas
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Backup e exportação</CardTitle>
          <CardDescription>
            Exporte todos os seus dados da plataforma
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Download className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Exportar dados (JSON)</p>
              <p className="text-sm text-muted-foreground">
                Inclui concursos, disciplinas, questões, simulados, sessões e anotações
              </p>
            </div>
            <Button
              onClick={exportarDados}
              className="ml-auto"
            >
              Exportar
            </Button>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm">
              Mantenha esse arquivo em local seguro. Ele contém todos os seus
              dados de estudo.
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Segurança</CardTitle>
          <CardDescription>
            Acesso e proteção de dados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Autenticação de dois fatores</p>
              <p className="text-sm text-muted-foreground">
                Gerencie na sua conta Supabase
              </p>
            </div>
            <Switch checked={false} onCheckedChange={() => {}} disabled />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Sessão atual</p>
              <p className="text-sm text-muted-foreground">Ativa</p>
            </div>
            <Button variant="outline" size="sm">Encerrar sessão</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
