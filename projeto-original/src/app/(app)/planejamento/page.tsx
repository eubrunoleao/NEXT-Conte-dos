"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Calendar, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Sessao {
  id: string;
  disciplina?: string;
  data: string;
  duracao_min?: number;
  observacoes?: string;
  created_at: string;
}

export default function PlanejamentoPage() {
  const supabase = createClient();
  const [sessoes, setSessoes] = useState<Sessao[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    carregarSessoes();
  }, []);

  async function carregarSessoes() {
    const { data, error } = await supabase
      .from("sessoes_estudo")
      .select("*")
      .order("data", { ascending: false });

    if (!error && data) {
      setSessoes(data as Sessao[]);
    }
    setLoading(false);
  }

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Planejamento</h1>
          <p className="text-muted-foreground">
            Calendário, cronograma e controle de sessões de estudo
          </p>
        </div>
        <DialogTrigger asChild>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova sessão
          </Button>
        </DialogTrigger>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar sessão de estudo</DialogTitle>
            <DialogDescription>
              Anote o tempo e a disciplina estudadas
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label>Disciplina</Label>
              <Input placeholder="Ex: Direito Constitucional" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Data</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Duração (minutos)</Label>
                <Input type="number" placeholder="60" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Observações</Label>
              <Textarea placeholder="O que foi estudado?" rows={2} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Registrar sessão</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Sessões esta semana</CardTitle>
            <CardDescription>{sessoes.length}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">Controle de tempo ativo</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Revisões pendentes</CardTitle>
            <CardDescription>0</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">Sistema de revisão espaçada</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Próximas atividades</CardTitle>
            <CardDescription>—</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">Sem atividades agendadas</span>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de sessões</CardTitle>
          <CardDescription>
            {sessoes.length} sessão(ões) registrada(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Disciplina</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Duração</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessoes.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.disciplina || "—"}</TableCell>
                    <TableCell>
                      {new Date(s.data).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell>{s.duracao_min ? `${s.duracao_min} min` : "—"}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Editar</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {sessoes.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                      Nenhuma sessão registrada ainda.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
