"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Play, BarChart3 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Simulado {
  id: string;
  nome: string;
  quantidade_questoes: number;
  tempo_min: number;
  data_realizada: string;
  resultado_percentual: number;
  acertos: number;
  erros: number;
  created_at: string;
}

export default function SimuladosPage() {
  const supabase = createClient();
  const [simulados, setSimulados] = useState<Simulado[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    carregarSimulados();
  }, []);

  async function carregarSimulados() {
    const { data, error } = await supabase
      .from("simulados")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setSimulados(data as Simulado[]);
    }
    setLoading(false);
  }

  async function criarSimulado() {
    // Redireciona para a tela de criação/resposta do simulado
    // Por enquanto, cria um registro vazio e abre
    setOpen(false);
  }

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Simulados</h1>
          <p className="text-muted-foreground">
            Crie simulados personalizados e acompanhe seu desempenho
          </p>
        </div>
        <DialogTrigger asChild>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo simulado
          </Button>
        </DialogTrigger>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo simulado</DialogTitle>
            <DialogDescription>
              Selecione disciplinas, quantidade de questões e tempo
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label>Nome do simulado</Label>
              <Input placeholder="Ex: Simulado RFB - Fase 1" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Quantidade de questões</Label>
                <Input type="number" defaultValue="30" />
              </div>
              <div className="space-y-2">
                <Label>Tempo (minutos)</Label>
                <Input type="number" defaultValue="60" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Disciplinas</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecionar disciplinas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="direito_administrativo">Direito Administrativo</SelectItem>
                  <SelectItem value="direito_constitucional">Direito Constitucional</SelectItem>
                  <SelectItem value="direito_tributario">Direito Tributário</SelectItem>
                  <SelectItem value="contabilidade">Contabilidade</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Criar simulado</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de simulados</CardTitle>
          <CardDescription>
            {simulados.length} simulado(s) realizado(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Questões</TableHead>
                  <TableHead>Tempo</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Acertos</TableHead>
                  <TableHead>Erros</TableHead>
                  <TableHead>Desempenho</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {simulados.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.nome}</TableCell>
                    <TableCell>{s.quantidade_questoes}</TableCell>
                    <TableCell>{s.tempo_min} min</TableCell>
                    <TableCell>{new Date(s.data_realizada).toLocaleDateString("pt-BR")}</TableCell>
                    <TableCell>{s.acertos}</TableCell>
                    <TableCell>{s.erros}</TableCell>
                    <TableCell>
                      <span className="font-medium">{s.resultado_percentual}%</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Ver detalhes</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {simulados.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-4">
                      Nenhum simulado realizado ainda.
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
