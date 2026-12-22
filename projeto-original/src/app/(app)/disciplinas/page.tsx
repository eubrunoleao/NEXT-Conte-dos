"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Disciplina {
  id: string;
  nome: string;
  descricao?: string;
  concurso_id?: string;
  peso?: number;
  created_at: string;
}

export default function DisciplinasPage() {
  const supabase = createClient();
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    carregarDisciplinas();
  }, []);

  async function carregarDisciplinas() {
    const { data, error } = await supabase
      .from("disciplinas")
      .select("*")
      .order("nome");

    if (!error && data) {
      setDisciplinas(data as Disciplina[]);
    }
    setLoading(false);
  }

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Disciplinas</h1>
          <p className="text-muted-foreground">
            Organize o conteúdo programático por disciplina
          </p>
        </div>
        <DialogTrigger asChild>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova disciplina
          </Button>
        </DialogTrigger>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova disciplina</DialogTitle>
            <DialogDescription>
              Cadastre uma disciplina e seus tópicos
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label>Nome</Label>
              <Input placeholder="Ex: Direito Administrativo" />
            </div>
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Textarea placeholder="Resumo da disciplina" rows={2} />
            </div>
            <div className="space-y-2">
              <Label>Conteúdo programático</Label>
              <Textarea placeholder="Cole o conteúdo programático" rows={3} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar disciplina</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Disciplinas cadastradas</CardTitle>
          <CardDescription>
            {disciplinas.length} disciplina(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Peso</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {disciplinas.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium">{d.nome}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{d.descricao || "—"}</TableCell>
                    <TableCell>{d.peso || "—"}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Gerenciar tópicos</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {disciplinas.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                      Nenhuma disciplina cadastrada.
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
