# Gerador de Questões — Concursos Fiscais, Bancários e Econômicos

Sistema inteligente de geração de questões integrado à plataforma pessoal de estudos, destinado à preparação para concursos públicos (Auditor-Fiscal RF, Analista-Tributário RF, Banco Central, Banco do Brasil, carreiras fiscais estaduais/municipais, controle, finanças públicas e fiscalização).

---

## 📁 Estrutura do Projeto

```
C:\IA Local\#1\Concurso/
├── app/
│   ├── layout.tsx              # Layout raiz + metadata + fonte Inter
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Tailwind + componentes customizados
│   ├── gerador/
│   │   └── page.tsx            # GERADOR DE QUESTÕES (interface principal)
│   └── api/
│       ├── concursos/route.ts          # GET lista concursos
│       ├── disciplinas/route.ts        # GET disciplinas por concurso
│       ├── assuntos/route.ts           # GET assuntos/subassuntos
│       ├── fontes/route.ts             # GET fontes de conhecimento
│       ├── gerar-questao/route.ts      # POST gera questão via IA
│       ├── responder/route.ts          # POST registra resposta + correção
│       ├── estatisticas/route.ts       # GET estatísticas do estudante
│       └── historico/route.ts          # GET histórico de respostas
├── lib/
│   ├── types.ts                # Tipos TS + dados seed (concursos, disciplinas, assuntos)
│   ├── ai-provider.ts          # Camada de abstração de IA (mock, Workers AI, OpenAI, Ollama)
│   ├── database.ts             # Camada de dados (memória, pronto para D1)
│   ├── validation.ts           # Validação automática de questões (Fase 8)
│   ├── prompts.ts              # Prompts por modalidade e perfil de banca (Fase 3)
│   └── catalogo-materiais.ts   # Integração com banco_conhecimento existente
├── database/
│   └── schema.sql              # Schema SQL para Cloudflare D1 (Fase 2)
├── banco_conhecimento/
│   └── 09_dados/
│       └── catalogo_materiais.json  # 6 materiais pré-existentes (editais, legislação)
├── scripts/
│   └── test-validacao.js       # Testes de validação (Fase 8)
├── wrangler.toml               # Config Cloudflare Workers/D1/R2 (Fase 9)
├── middleware.ts               # Proteção de endpoints (Fase 9)
├── .env.example                # Variáveis de ambiente (chaves nunca no frontend)
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── tailwind.config.js
├── next-env.d.ts
├── package.json
├── DEPLOY.md                   # Guia de deploy Cloudflare
└── README.md
```

---

## ✅ Fases Implementadas (1-9)

| Fase | Componente | Status |
|------|-----------|--------|
| 1 | Análise de arquitetura | Concluído (projeto do zero) |
| 2 | Modelo de dados (D1 + tipos TS) | Concluído |
| 3 | Mecanismo de geração com IA | Concluído (camada abstração + prompts) |
| 4 | Integração com banco de conhecimento | Concluído (catalogo-materiais.ts) |
| 5 | Correção e explicação | Concluído (API + painel de correção) |
| 6 | Interface GERADOR DE QUESTÕES | Concluído |
| 7 | Histórico e estatísticas | Concluído |
| 8 | Validação e testes | Concluído (validador + 10 testes passando) |
| 9 | Otimização e implantação | Concluído (wrangler.toml, middleware, DEPLOY.md) |

---

## 🎯 Funcionalidades da Interface

**Seletores:**
- Concurso (RF, BC, BB, Sefaz, etc.)
- Disciplina (por concurso)
- Assunto/Subassunto (hierárquico)
- Perfil de banca: Cebraspe, FGV, FCC, Cesgranrio, nenhum
- Dificuldade: 5 níveis (Básico → Especialista)
- Modalidade: Múltipla escolha (5 alt), Certo/Errado, Cálculo, Interpretativa, Aplicação prática, Discursiva
- Quantidade: 1-50 questões
- 6 Modos de uso

**Área de resolução:**
- Sem gabarito visível antes da resposta
- Correção após resposta com: explicação, fundamento teórico, dispositivo normativo, referências, passo a passo de cálculo
- Histórico recente e estatísticas (aproveitamento, desempenho por assunto)

---

## 🧪 Testes de Validação (Fase 8)

Executar com: `node scripts/test-validacao.js`

Resultado: **10/10 passando**

- Questão válida passa sem erros
- Rejeita 4 alternativas (multipla escolha exige 5)
- Rejeita gabarito inválido (F em A-E)
- Aceita Certo/Errado com C
- Rejeita gabarito X em certo/errado
- Detecta duplicação exata de enunciado
- Não flagra texto diferente como duplicata
- Valida parâmetros de geração
- Rejeita parâmetros inválidos
- Detecta e avisa sobre afirmação de autoria oficial

---

## 🚀 Deploy (Fase 9)

Consulte `DEPLOY.md` para o guia completo de deploy no Cloudflare Pages + Workers + D1.

**Problema conhecido:** O caractere `#` no caminho do diretório (`C:\IA Local\#1\Concurso`) causa falha no `next build` (webpack node-file-trace null byte). **Mover o projeto para um caminho sem `#` antes do build de produção.**

---

## 🔒 Regras de Qualidade (Seção 17)

- Questões são **INÉDITAS** de treinamento, nunca oficiais de provas anteriores.
- **Não afirmar** que a questão foi produzida por determinada banca oficial.
- **Não inventar** artigos, leis, súmulas, precedentes ou referências.
- **Não revelar gabarito** antes da resposta do estudante.
- Quando não houver fundamentação suficiente, **informar a limitação**.
- Dificuldade baseada em complexidade real de raciocínio, não em enunciados confusos.

---

## 🛠️ Comandos

```bash
# Instalar dependências
npm install

# Desenvolvimento (após mover para caminho sem #)
npm run dev

# Build de produção (requer caminho sem #)
npm run build

# Executar testes de validação
node scripts/test-validacao.js
```
