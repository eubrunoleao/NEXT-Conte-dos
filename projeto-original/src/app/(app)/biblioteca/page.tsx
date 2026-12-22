"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Material {
  id: string;
  titulo: string;
  tipo: string;
  disciplina?: string;
  categoria?: string;
  url_arquivo?: string;
  created_at: string;
}

export default function BibliotecaPage() {
  const supabase = createClient();
  const [materiais, setMateriais] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarMateriais();
  }, []);

  async function carregarMateriais() {
    const { data, error } = await supabase
      .from("materiais")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setMateriais(data as Material[]);
    }
    setLoading(false);
  }

  const tipos = ["pdf", "livro", "resumo", "mapa_mental", "legislacao", "jurisprudencia", "anotacao", "documento_oficial", "link"];

  if (loading) return <div className="p-4">Carregando...</div>;

  const filtrados = materiais.filter((m) =>
    m.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Biblioteca</h1>
          <p className="text-muted-foreground">
            Repositório de materiais de estudo
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Buscar materiais..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-64"
          />
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Adicionar material
            </Button>
          </DialogTrigger>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo material</DialogTitle>
            <DialogDescription>
              Adicione um PDF, link ou documento à biblioteca
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label>Título</Label>
              <Input placeholder="Ex: Lei 8.112/90 - Estatuto dos Servidores" />
            </div>
            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  {tipos.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t.replace(/_/g, " ").toUpperCase()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Disciplina associada</Label>
              <Input placeholder="Ex: Direito Administrativo" />
            </div>
            <div className="space-y-2">
              <Label>Categoria / Tag</Label>
              <Input placeholder="Ex: Legislação" />
            </div>
            <div className="space-y-2">
              <Label>Arquivo PDF ou link</Label>
              <Input type="url" placeholder="https://..." />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar material</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Materiais da biblioteca</CardTitle>
          <CardDescription>
            {filtrados.length} material(is)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Disciplina</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtrados.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.titulo}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{m.tipo.replace(/_/g, " ").toUpperCase()}</Badge>
                    </TableCell>
                    <TableCell>{m.disciplina || "—"}</TableCell>
                    <TableCell>{m.categoria || "—"}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Abrir</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtrados.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                      Nenhum material encontrado.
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
