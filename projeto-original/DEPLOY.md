# Deploy na Cloudflare Pages (Grátis)

Este guia mostra como publicar a Plataforma de Estudos para Concursos na Cloudflare Pages usando o domínio gratuito fornecido pela Cloudflare (`seu-projeto.pages.dev`).

## Pré-requisitos

1. Conta no [Cloudflare](https://dash.cloudflare.com) (gratuita)
2. Conta no [GitHub](https://github.com) (gratuita)
3. Projeto Supabase criado (para banco de dados e autenticação)

---

## Passo 1: Preparar o repositório GitHub

```bash
# Na pasta do projeto
cd C:\IA Local\#1\Concurso

# Inicializar git (se ainda não foi feito)
git init

# Adicionar remote do seu repositório GitHub
git remote add origin https://github.com/SEU_USUARIO/plataforma-concurso.git

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Primeiro commit - plataforma de estudos para concursos"

# Enviar para o GitHub
git branch -M main
git push -u origin main
```

> **Importante:** Não commite o arquivo `.env`. Ele está no `.gitignore` e contém credenciais do Supabase.

---

## Passo 2: Criar projeto no Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto (plano Free é suficiente para uso individual)
3. Vá em **Settings > API** e copie:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Vá no **SQL Editor** e execute o schema completo (veja abaixo)
5. No **Storage**, crie um bucket chamado `materiais` (público ou privado, conforme preferir)

### Schema SQL (copie e cole no SQL Editor do Supabase)

```sql
-- Habilitar extensão UUID
create extension if not exists "uuid-ossp";

-- Profiles
create table profiles (
  id uuid references auth.users not null primary key,
  nome text,
  email text,
  tema text default 'system',
  meta_diaria_horas int default 2,
  meta_semanal_horas int default 14,
  created_at timestamptz default now()
);

-- Concursos
create table concursos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  nome_orgao text not null,
  nome_cargo text not null,
  escolaridade text,
  remuneracao text,
  situacao text default 'edital_publicado',
  edital_url text,
  banca text,
  disciplinas_exigidas text,
  conteudo_programatico text,
  quantidade_questoes int,
  prova_objetiva_data date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Disciplinas
create table disciplinas (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  concurso_id uuid references concursos(id),
  nome text not null,
  descricao text,
  conteudo_programatico text,
  peso int,
  ordem int,
  created_at timestamptz default now()
);

-- Tópicos
create table topicos (
  id uuid default gen_random_uuid() primary key,
  disciplina_id uuid references disciplinas(id) on delete cascade,
  nome text not null,
  descricao text,
  ordem int
);

-- Subtópicos
create table subtopicos (
  id uuid default gen_random_uuid() primary key,
  topico_id uuid references topicos(id) on delete cascade,
  nome text not null,
  descricao text,
  ordem int
);

-- Sessões de estudo
create table sessoes_estudo (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  disciplina_id uuid references disciplinas(id),
  topico_id uuid references topicos(id),
  data date not null,
  duracao_min int,
  observacoes text,
  created_at timestamptz default now()
);

-- Questões
create table questoes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  disciplina_id uuid references disciplinas(id),
  topico_id uuid references topicos(id),
  subtopico_id uuid references subtopicos(id),
  enunciado text not null,
  alternativas jsonb not null,
  gabarito text not null,
  comentario_explicativo text,
  banca text,
  concurso_relacionado_id uuid references concursos(id),
  ano int,
  dificuldade text check (dificuldade in ('facil','medio','dificil')),
  created_at timestamptz default now()
);

-- Respostas de questões
create table respostas_questoes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  questao_id uuid references questoes(id) on delete cascade,
  alternativa_escolhida text,
  correta boolean not null,
  respondido_em timestamptz default now(),
  tempo_gasto_s int
);

-- Simulados
create table simulados (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  nome text not null,
  disciplinas jsonb,
  quantidade_questoes int,
  tempo_min int,
  data_realizada date,
  resultado_percentual numeric,
  acertos int,
  erros int,
  analise_por_disciplina jsonb,
  created_at timestamptz default now()
);

-- Revisões (revisão espaçada)
create table revisoes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  disciplina_id uuid references disciplinas(id),
  topico_id uuid references topicos(id),
  subtopico_id uuid references subtopicos(id),
  data_revisao date not null,
  tipo text default 'espacada',
  concluida boolean default false,
  intervalo_dias int,
  created_at timestamptz default now()
);

-- Materiais da biblioteca
create table materiais (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  disciplina_id uuid references disciplinas(id),
  topico_id uuid references topicos(id),
  subtopico_id uuid references subtopicos(id),
  titulo text not null,
  tipo text,
  url_arquivo text,
  url_link text,
  categorias jsonb,
  created_at timestamptz default now()
);

-- Anotações
create table notas (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  disciplina_id uuid references disciplinas(id),
  topico_id uuid references topicos(id),
  subtopico_id uuid references subtopicos(id),
  titulo text not null,
  conteudo text,
  categoria text,
  importante boolean default false,
  material_relacionado_id uuid references materiais(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) - Cada usuário acessa apenas seus dados
-- ============================================================
alter table profiles enable row level security;
alter table concursos enable row level security;
alter table disciplinas enable row level security;
alter table topicos enable row level security;
alter table subtopicos enable row level security;
alter table sessoes_estudo enable row level security;
alter table questoes enable row level security;
alter table respostas_questoes enable row level security;
alter table simulados enable row level security;
alter table revisoes enable row level security;
alter table materiais enable row level security;
alter table notas enable row level security;

-- Políticas RLS
create policy "profiles_own" on profiles for all using (auth.uid() = id);
create policy "concursos_own" on concursos for all using (auth.uid() = user_id);
create policy "disciplinas_own" on disciplinas for all using (auth.uid() = user_id);
create policy "topicos_own" on topicos for all using (auth.uid() = user_id);
create policy "subtopicos_own" on subtopicos for all using (auth.uid() = user_id);
create policy "sessoes_estudo_own" on sessoes_estudo for all using (auth.uid() = user_id);
create policy "questoes_own" on questoes for all using (auth.uid() = user_id);
create policy "respostas_questoes_own" on respostas_questoes for all using (auth.uid() = user_id);
create policy "simulados_own" on simulados for all using (auth.uid() = user_id);
create policy "revisoes_own" on revisoes for all using (auth.uid() = user_id);
create policy "materiais_own" on materiais for all using (auth.uid() = user_id);
create policy "notas_own" on notas for all using (auth.uid() = user_id);
```

---

## Passo 3: Conectar o GitHub ao Cloudflare Pages

1. Acesse [Cloudflare Pages](https://dash.cloudflare.com/pages)
2. Clique em **Create a project**
3. Escolha **Connect to Git**
4. Selecione o repositório `plataforma-concurso`
5. Na tela de configuração de build, use:
   - **Framework preset:** Next.js (ou None / Static HTML)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (ou deixe vazio se o projeto está na raiz do repositório)

### Variáveis de ambiente

Na mesma tela, adicione:
| Variável | Valor |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://seu-projeto.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `sua-chave-anona-do-supabase` |

Clique em **Save and Deploy**.

---

## Passo 4: Configurar domínio gratuito da Cloudflare

Após o deploy, a Cloudflare atribuirá automaticamente um domínio gratuito no formato:

```
https://plataforma-concurso.pages.dev
```

Você pode alterar esse nome nas configurações do projeto em **Custom domains**.

---

## Passo 5: Restringir acesso com Cloudflare Access (opcional mas recomendado)

Como a plataforma contém dados pessoais de estudos, é recomendado restringir o acesso:

1. Acesse [Cloudflare Zero Trust](https://zero-trust.dash.cloudflare.com)
2. Vá em **Access > Applications > Add an application**
3. Selecione **Self-hosted**
4. Configure:
   - **Application name:** Plataforma de Estudos
   - **Domain:** Escolha o domínio `.pages.dev` criado acima
   - **Subpath:** deixe vazio (para proteger todo o site)
5. Em **Identity providers**, adicione:
   - **One-time PIN (Email):** para receber código por e-mail
   - Ou seu provedor de e-mail preferido
6. Em **Policies**, adicione uma regra permitindo apenas seu e-mail:
   - **Selector:** Email
   - **Operator:** Equals
   - **Value:** `seu-email@exemplo.com`
7. Salve a aplicação

Agora, ao acessar o site, o Cloudflare pedirá autenticação antes de liberar o acesso.

---

## Passo 6: Verificar o site

1. Acesse `https://plataforma-concurso.pages.dev`
2. Você será redirecionado para `/login` (ou Cloudflare Access, se configurado)
3. Cadastre seu usuário e comece a usar a plataforma

---

## 📱 PWA (Progressive Web App) — Instalável no celular e desktop

O site já vem configurado como PWA. Após o deploy, os usuários podem instalar o aplicativo diretamente no celular ou computador, sem passar por loja de aplicativos.

### Arquivos PWA incluídos no projeto

| Arquivo | Caminho | Função |
|---------|---------|--------|
| Manifesto | `public/manifest.webmanifest` | Nome, ícones, cores e comportamento de instalação |
| Service Worker | `public/sw.js` | Coloca o site em cache e permite uso offline |
| Ícone 192 | `public/icon-192.svg` | Ícone de instalação no Android |
| Ícone 512 | `public/icon-512.svg` | Ícone de instalação no iOS/Desktop |

### Como funciona

1. **Instalação**: Ao acessar o site pelo navegador (Chrome, Edge, Safari), aparece a opção "Instalar app" ou "Adicionar à tela de início".
2. **Offline**: O Service Worker coloca as páginas em cache. Se abrir sem internet, o app carrega do cache.
3. **Sem backend próprio**: Tudo roda no navegador + Supabase (banco na nuvem gratuita). Não há servidor próprio.

---

## Atualizações futuras

Cada vez que você fizer `git push` para o GitHub, o Cloudflare Pages fará o rebuild e redeploy automaticamente.

---

## Estrutura de pastas do projeto (pronto para deploy)

```
plataforma-concurso/
├── out/                    # Site estático gerado (Cloudflare Pages publica esta pasta)
├── public/
│   ├── _headers            # Cabeçalhos de segurança
│   ├── _redirects          # Redirecionamentos
│   ├── manifest.webmanifest| Manifesto PWA
│   ├── sw.js               # Service Worker PWA (offline/cache)
│   ├── icon-192.svg        # Ícone PWA (Android)
│   └── icon-512.svg        # Ícone PWA (iOS/Desktop)
├── src/
│   ├── app/
│   │   ├── (auth)/         # Login e cadastro
│   │   └── (app)/          # Dashboard, concursos, disciplinas, etc.
│   ├── components/
│   │   ├── ui/             # shadcn/ui
│   │   └── layout/         # Sidebar, top-nav, tema
│   └── lib/
│       └── supabase/       # Clientes Supabase
├── middleware.ts           # Proteção de rotas (auth guard)
├── next.config.js          # Configuração Next.js (output: export)
├── wrangler.toml           # Configuração Cloudflare (opcional, para wrangler CLI)
├── .env                    # Variáveis de ambiente (NÃO commitar)
├── .env.example            # Exemplo de variáveis
├── .gitignore              # Arquivos ignorados pelo git
├── README.md               # Documentação completa
└── package.json            # Dependências
```

---

## Solução de problemas

| Problema | Solução |
|----------|---------|
| Build falha no Cloudflare | Verifique se `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` estão configurados |
| Erro de autenticação | Verifique se o Supabase Auth está ativado e o email está confirmado |
| Imagens não carregam | O `next.config.js` tem `images.unoptimized: true` para export estático |
| Cloudflare Access bloqueia | Verifique se seu e-mail está na policy de acesso |

---

## Custo estimado

| Serviço | Plano | Custo |
|---------|-------|-------|
| Cloudflare Pages | Free | R$ 0 |
| Cloudflare Access | Free (até 50 usuários) | R$ 0 |
| Supabase | Free | R$ 0 |
| GitHub | Free (repositório privado) | R$ 0 |
| **Total** | | **R$ 0 / mês** |
