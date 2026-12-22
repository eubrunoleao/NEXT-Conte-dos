"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Filter } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const questoesSchema = z.object({
  enunciado: z.string().min(5, "Enunciado é obrigatório"),
  alternativa_a: z.string().min(1, "Alternativa A é obrigatória"),
  alternativa_b: z.string().min(1, "Alternativa B é obrigatória"),
  alternativa_c: z.string().min(1, "Alternativa C é obrigatória"),
  alternativa_d: z.string().min(1, "Alternativa D é obrigatória"),
  alternativa_e: z.string().optional(),
  gabarito: z.enum(["A", "B", "C", "D", "E"]),
  comentario_explicativo: z.string().optional(),
  disciplina: z.string().min(1, "Disciplina é obrigatória"),
  assunto: z.string().optional(),
  banca: z.string().optional(),
  concurso_relacionado: z.string().optional(),
  ano: z.coerce.number().optional(),
  dificuldade: z.enum(["facil", "medio", "dificil"]),
});

type QuestoesFormValues = z.infer<typeof questoesSchema>;

interface Questao {
  id: string;
  enunciado: string;
  gabarito: string;
  disciplina: string;
  assunto?: string;
  banca?: string;
  ano?: number;
  dificuldade: string;
  created_at: string;
}

export default function QuestoesPage() {
  const supabase = createClient();
  const [questoes, questoesSet] = useState<Questao[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [filtroDisciplina, setFiltroDisciplina] = useState("");
  const [filtroBanca, setFiltroBanca] = useState("");
  const [filtroDificuldade, setFiltroDificuldade] = useState("");

  const form = useForm<QuestoesFormValues>({
    resolver: zodResolver(questoesSchema),
    defaultValues: {
      enunciado: "",
      alternativa_a: "",
      alternativa_b: "",
      alternativa_c: "",
      alternativa_d: "",
      alternativa_e: "",
      gabarito: "A",
      comentario_explicativo: "",
      disciplina: "",
      assunto: "",
      banca: "",
      concurso_relacionado: "",
      ano: undefined,
      dificuldade: "medio",
    },
  });

  useEffect(() => {
    carregarQuestoes();
  }, []);

  async function carregarQuestoes() {
    let query = supabase.from("questoes").select("*").order("created_at", { ascending: false });

    if (filtroDisciplina) {
      query = query.ilike("disciplina", `%${filtroDisciplina}%`);
    }
    if (filtroBanca) {
      query = query.ilike("banca", `%${filtroBanca}%`);
    }
    if (filtroDificuldade) {
      query = query.eq("dificuldade", filtroDificuldade);
    }

    const { data, error } = await query;

    if (!error && data) {
      questoesSet(data as Questao[]);
    }
    setLoading(false);
  }

  async function onSubmit(values: QuestoesFormValues) {
    const { error } = await supabase.from("questoes").insert([
      {
        enunciado: values.enunciado,
        alternativas: {
          A: values.alternativa_a,
          B: values.alternativa_b,
          C: values.alternativa_c,
          D: values.alternativa_d,
          E: values.alternativa_e || null,
        },
        gabarito: values.gabarito,
        comentario_explicativo: values.comentario_explicativo || null,
        disciplina: values.disciplina,
        assunto: values.assunto || null,
        banca: values.banca || null,
        concurso_relacionado: values.concurso_relacionado || null,
        ano: values.ano || null,
        dificuldade: values.dificuldade,
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    setOpen(false);
    form.reset();
    carregarQuestoes();
  }

  const dificuldades = ["facil", "medio", "dificil"];

  if (loading) return <div className="p-4">Carregando...</div>;

  const questoesFiltradas = questoes.filter((q) => {
    if (filtroDisciplina && !q.disciplina.toLowerCase().includes(filtroDisciplina.toLowerCase())) return false;
    if (filtroBanca && (!q.banca || !q.banca.toLowerCase().includes(filtroBanca.toLowerCase()))) return false;
    if (filtroDificuldade && q.dificuldade !== filtroDificuldade) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Questões</h1>
          <p className="text-muted-foreground">
            Cadastre e organize questões de concursos públicos
          </p>
        </div>
        <DialogTrigger asChild>
          <Button className="ml-auto md:ml-0">
            <Plus className="h-4 w-4 mr-2" />
            Nova questão
          </Button>
        </DialogTrigger>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label>Disciplina</Label>
              <Input
                placeholder="Filtrar por disciplina"
                value={filtroDisciplina}
                onChange={(e) => setFiltroDisciplina(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Banca</Label>
              <Input
                placeholder="Filtrar por banca"
                value={filtroBanca}
                onChange={(e) => setFiltroBanca(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Dificuldade</Label>
              <Select value={filtroDificuldade} onValueChange={setFiltroDificuldade}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todas</SelectItem>
                  {dificuldades.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d.charAt(0).toUpperCase() + d.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Nova questão</DialogTitle>
            <DialogDescription>
              Cadastre uma questão com gabarito e comentário
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Enunciado</Label>
              <Textarea
                {...form.register("enunciado")}
                placeholder="Qual é o enunciado da questão?"
                rows={3}
                required
              />
              {form.formState.errors.enunciado && (
                <p className="text-sm text-destructive">{form.formState.errors.enunciado.message}</p>
              )}
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Alternativa A</Label>
                <Input {...form.register("alternativa_a")} required />
              </div>
              <div className="space-y-2">
                <Label>Alternativa B</Label>
                <Input {...form.register("alternativa_b")} required />
              </div>
              <div className="space-y-2">
                <Label>Alternativa C</Label>
                <Input {...form.register("alternativa_c")} required />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Alternativa D</Label>
                <Input {...form.register("alternativa_d")} required />
              </div>
              <div className="space-y-2">
                <Label>Alternativa E</Label>
                <Input {...form.register("alternativa_e")} />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Gabarito</Label>
                <Select {...form.register("gabarito")} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {["A", "B", "C", "D", "E"].map((letra) => (
                      <SelectItem key={letra} value={letra}>
                        Alternativa {letra}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.gabarito && (
                  <p className="text-sm text-destructive">{form.formState.errors.gabarito.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Dificuldade</Label>
                <Select {...form.register("dificuldade")} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {dificuldades.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d.charAt(0).toUpperCase() + d.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Ano</Label>
                <Input type="number" {...form.register("ano")} />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Disciplina</Label>
                <Input {...form.register("disciplina")} placeholder="Ex: Direito Administrativo" required />
                {form.formState.errors.disciplina && (
                  <p className="text-sm text-destructive">{form.formState.errors.disciplina.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Assunto</Label>
                <Input {...form.register("assunto")} placeholder="Ex: Licitações" />
              </div>
              <div className="space-y-2">
                <Label>Banca</Label>
                <Input {...form.register("banca")} placeholder="Ex: FGV" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Comentário explicativo</Label>
              <Textarea
                {...form.register("comentario_explicativo")}
                placeholder="Explique por que o gabarito está correto"
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar questão</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Questões cadastradas</CardTitle>
          <CardDescription>
            {questoesFiltradas.length} questão(ões)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Enunciado</TableHead>
                  <TableHead>Disciplina</TableHead>
                  <TableHead>Assunto</TableHead>
                  <TableHead>Banca</TableHead>
                  <TableHead>Ano</TableHead>
                  <TableHead>Dificuldade</TableHead>
                  <TableHead>Gabarito</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {questoesFiltradas.map((q) => (
                  <TableRow key={q.id}>
                    <TableCell className="max-w-[300px] truncate" title={q.enunciado}>
                      {q.enunciado}
                    </TableCell>
                    <TableCell>{q.disciplina}</TableCell>
                    <TableCell>{q.assunto || "—"}</TableCell>
                    <TableCell>{q.banca || "—"}</TableCell>
                    <TableCell>{q.ano || "—"}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{q.dificuldade}</Badge>
                    </TableCell>
                    <TableCell>{q.gabarito}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">Responder</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {questoesFiltradas.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-4">
                      Nenhuma questão encontrada com os filtros aplicados.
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
