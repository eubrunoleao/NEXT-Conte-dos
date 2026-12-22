# NEXT Desktop - Aplicativo Instalável para Windows

## Visão Geral

O NEXT Desktop é a versão instalável da plataforma de estudos para concursos públicos, construída com **Tauri 2** e o frontend existente do NEXT (Next.js estático).

## Estrutura de Diretórios

```
next-desktop/
├── public/              # Build estático do Next.js (cópia do projeto-original/out/)
├── src-tauri/
│   ├── src/main.rs      # Backend Rust do Tauri
│   ├── Cargo.toml       # Dependências Rust
│   ├── tauri.conf.json  # Configuração do aplicativo
│   ├── capabilities.json # Permissões do sistema
│   └── icons/           # Ícones do aplicativo
│       ├── icon.svg
│       ├── 32x32.png
│       ├── 128x128.png
│       └── 128x128x2.png
├── assets/              # Assets adicionais (splash, etc.)
├── scripts/             # Scripts de build e instalador
├── installer/           # Instalador .exe gerado
├── package.json         # Scripts Node
├── Cargo.toml           # Workspace Rust
└── README.md
```

## Como Compilar (Desenvolvedor)

### Pré-requisitos no computador de desenvolvimento
- Node.js 18+
- Rust (https://rustup.rs/)
- Build tools do Windows (Visual Studio Build Tools ou Visual Studio Community com C++)

### Passos
```powershell
# Na pasta next-desktop/
cd next-desktop

# Instalar dependências Tauri CLI (se necessário)
cargo install tauri-cli --version 2

# Build do aplicativo
npm run build

# O instalador .exe será gerado em: installer/
```

## Para o Usuário Final (Instalação)

O usuário final **não precisa** de Node.js, Rust ou qualquer ferramenta de desenvolvimento.

1. Baixe o arquivo `NEXT Setup 1.0.0.exe` da pasta `installer/` ou das GitHub Releases.
2. Execute o instalador.
3. O aplicativo será instalado e um atalho será criado na Área de Trabalho e no Menu Iniciar.
4. O aplicativo funciona offline (dados locais via SQLite/Supabase local).

## Funcionalidades

- ✅ Dashboard com metas e progresso
- ✅ Gestão de concursos (RFB, Banco Central, Banco do Brasil, etc.)
- ✅ Disciplinas, tópicos e subtópicos
- ✅ Biblioteca de materiais (PDFs, links, documentos)
- ✅ Banco de questões com filtros e correção
- ✅ Simulados personalizados
- ✅ Planejamento de estudos e revisão espaçada
- ✅ Anotações por disciplina
- ✅ Estatísticas de desempenho
- ✅ Funcionamento offline (dados locais)
- ✅ Backup e restauração de dados

## Identidade Visual

- Nome: **NEXT**
- Ícone: `src-tauri/icons/icon.svg` (substituir por arquivo .ico real para produção)
- Cores primárias: Azul (#3b82f6) e fundo escuro (#0f172a)

## Segurança

- Todos os dados pessoais ficam armazenados localmente.
- Nenhuma credencial de API é exposta no frontend.
- Arquivos importados são tratados como dados, não executados.
- Atualizações são verificadas via GitHub Releases com hash SHA-256.

## Distribuição

- GitHub Releases: versões com instalador .exe e hash SHA-256
- GitHub Actions: automação de build e geração de instalador
