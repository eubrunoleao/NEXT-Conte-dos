"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, FileText, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Nota {
  id: string;
  titulo: string;
  conteudo?: string;
  categoria?: string;
  importante?: boolean;
  disciplina?: string;
  created_at: string;
}

export default function AnotacoesPage() {
  const supabase = createClient();
  const [notas, setNotas] = useState<Nota[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarNotas();
  }, []);

  async function carregarNotas() {
    const { data, error } = await supabase
      .from("notas")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setNotas(data as Nota[]);
    }
    setLoading(false);
  }

  const filtradas = notas.filter((n) =>
    n.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Anotações</h1>
          <p className="text-muted-foreground">
            Notas por disciplina e assunto
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Buscar anotações..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-64"
          />
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova nota
            </Button>
          </DialogTrigger>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova anotação</DialogTitle>
            <DialogDescription>
              Escreva uma anotação de estudo
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label>Título</Label>
              <Input placeholder="Ex: Princípios do Direito Administrativo" />
            </div>
            <div className="space-y-2">
              <Label>Disciplina</Label>
              <Input placeholder="Ex: Direito Administrativo" />
            </div>
            <div className="space-y-2">
              <Label>Categoria</Label>
              <Input placeholder="Ex: Resumo, Mapas, Legislação" />
            </div>
            <div className="space-y-2">
              <Label>Conteúdo</Label>
              <Textarea placeholder="Escreva sua anotação..." rows={4} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar nota</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Anotações</CardTitle>
          <CardDescription>
            {filtradas.length} nota(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Disciplina</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Importante</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtradas.map((n) => (
                  <TableRow key={n.id}>
                    <TableCell className="font-medium">{n.titulo}</TableCell>
                    <TableCell>{n.disciplina || "—"}</TableCell>
                    <TableCell>{n.categoria || "—"}</TableCell>
                    <TableCell>
                      {n.importante ? (
                        <span className="text-xs font-medium text-yellow-500">★</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Editar</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtradas.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                      Nenhuma anotação encontrada.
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
