"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const concursoSchema = z.object({
  nome_orgao: z.string().min(2, "Órgão é obrigatório"),
  nome_cargo: z.string().min(2, "Cargo é obrigatório"),
  escolaridade: z.string().min(1, "Escolaridade é obrigatória"),
  remuneracao: z.string().optional(),
  situacao: z.string().min(1, "Situação é obrigatória"),
  edital_url: z.string().url().or(z.literal("")).optional(),
  banca: z.string().min(1, "Banca é obrigatória"),
  disciplinas_exigidas: z.string().optional(),
  conteudo_programatico: z.string().optional(),
  quantidade_questoes: z.coerce.number().optional(),
  prova_objetiva_data: z.string().optional(),
});

type ConcursoFormValues = z.infer<typeof concursoSchema>;

interface Concurso {
  id: string;
  nome_orgao: string;
  nome_cargo: string;
  escolaridade: string;
  remuneracao?: string;
  situacao: string;
  edital_url?: string;
  banca: string;
  created_at: string;
}

export default function ConcursosPage() {
  const supabase = createClient();
  const [concursos, setConcursos] = useState<Concurso[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const form = useForm<ConcursoFormValues>({
    resolver: zodResolver(concursoSchema),
    defaultValues: {
      nome_orgao: "",
      nome_cargo: "",
      escolaridade: "",
      remuneracao: "",
      situacao: "edital_publicado",
      edital_url: "",
      banca: "",
      disciplinas_exigidas: "",
      conteudo_programatico: "",
      quantidade_questoes: undefined,
      prova_objetiva_data: "",
    },
  });

  useEffect(() => {
    carregarConcursos();
  }, []);

  async function carregarConcursos() {
    const { data, error } = await supabase
      .from("concursos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setConcursos(data as Concurso[]);
    }
    setLoading(false);
  }

  async function onSubmit(values: ConcursoFormValues) {
    const { error } = await supabase.from("concursos").insert([
      {
        nome_orgao: values.nome_orgao,
        nome_cargo: values.nome_cargo,
        escolaridade: values.escolaridade,
        remuneracao: values.remuneracao || null,
        situacao: values.situacao,
        edital_url: values.edital_url || null,
        banca: values.banca,
        disciplinas_exigidas: values.disciplinas_exigidas || null,
        conteudo_programatico: values.conteudo_programatico || null,
        quantidade_questoes: values.quantidade_questoes || null,
        prova_objetiva_data: values.prova_objetiva_data || null,
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    setOpen(false);
    form.reset();
    carregarConcursos();
  }

  async function excluir(id: string) {
    if (!confirm("Tem certeza que deseja excluir este concurso?")) return;
    await supabase.from("concursos").delete().eq("id", id);
    carregarConcursos();
  }

  const situacoes = [
    "edital_publicado",
    "inscricoes_abertas",
    "prova_realizada",
    "resultado",
    "cancelado",
  ];

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Concursos</h1>
          <p className="text-muted-foreground">
            Cadastre e administre os concursos que está preparando
          </p>
        </div>
        <DialogTrigger asChild>
          <Button className="ml-auto md:ml-0">
            <Plus className="h-4 w-4 mr-2" />
            Novo concurso
          </Button>
        </DialogTrigger>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Novo concurso</DialogTitle>
            <DialogDescription>
              Preencha os dados do concurso público
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Órgão</Label>
                <Input
                  {...form.register("nome_orgao")}
                  placeholder="Ex: Receita Federal do Brasil"
                  required
                />
                {form.formState.errors.nome_orgao && (
                  <p className="text-sm text-destructive">{form.formState.errors.nome_orgao.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Cargo</Label>
                <Input
                  {...form.register("nome_cargo")}
                  placeholder="Ex: Auditor-Fiscal"
                  required
                />
                {form.formState.errors.nome_cargo && (
                  <p className="text-sm text-destructive">{form.formState.errors.nome_cargo.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Escolaridade</Label>
              <Input
                {...form.register("escolaridade")}
                placeholder="Ex: Superior"
                required
              />
              {form.formState.errors.escolaridade && (
                <p className="text-sm text-destructive">{form.formState.errors.escolaridade.message}</p>
              )}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Remuneração (informativa)</Label>
                <Input
                  {...form.register("remuneracao")}
                  placeholder="Ex: R$ 20.000,00"
                />
              </div>
              <div className="space-y-2">
                <Label>Situação</Label>
                <Select
                  {...form.register("situacao")}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {situacoes.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s.replace(/_/g, " ").toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.situacao && (
                  <p className="text-sm text-destructive">{form.formState.errors.situacao.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Banca organizadora</Label>
              <Input
                {...form.register("banca")}
                placeholder="Ex: Cespe, FGV, Banca do Brasil"
                required
              />
              {form.formState.errors.banca && (
                <p className="text-sm text-destructive">{form.formState.errors.banca.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>URL do edital</Label>
              <Input
                {...form.register("edital_url")}
                type="url"
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label>Disciplinas exigidas (separadas por vírgula)</Label>
              <Input {...form.register("disciplinas_exigidas")} />
            </div>
            <div className="space-y-2">
              <Label>Conteúdo programático</Label>
              <Textarea
                {...form.register("conteudo_programatico")}
                placeholder="Cole aqui o conteúdo programático do edital"
                rows={3}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Quantidade de questões</Label>
                <Input
                  type="number"
                  {...form.register("quantidade_questoes")}
                />
              </div>
              <div className="space-y-2">
                <Label>Data da prova objetiva</Label>
                <Input type="date" {...form.register("prova_objetiva_data")} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar concurso</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Concursos cadastrados</CardTitle>
          <CardDescription>
            {concursos.length} concurso(s) encontrado(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Órgão</TableHead>
                  <TableHead>Cargo</TableHead>
                  <TableHead>Banca</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead>Edital</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {concursos.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.nome_orgao}</TableCell>
                    <TableCell>{c.nome_cargo}</TableCell>
                    <TableCell>{c.banca}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {c.situacao.replace(/_/g, " ").toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {c.edital_url ? (
                        <a
                          href={c.edital_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-xs underline"
                        >
                          Ver edital
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => excluir(c.id)}
                        className="text-destructive"
                      >
                        Excluir
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {concursos.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-4">
                      Nenhum concurso cadastrado. Adicione o primeiro concurso acima.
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
