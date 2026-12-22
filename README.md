# NEXT - Plataforma de Estudos para Concursos (Desktop)

Aplicativo desktop instalável para Windows 10/11, construído com **Tauri 2** e o frontend web existente do NEXT.

## Estrutura do Repositório

```
NEXTappPC/
├── projeto-original/      # Código fonte original do NEXT (web) - preservado
├── next-desktop/          # Aplicativo desktop (Tauri 2)
│   ├── public/            # Build estático do frontend
│   ├── src-tauri/         # Backend Rust do Tauri
│   ├── assets/            # Imagens e assets
│   ├── scripts/           # Scripts de build
│   ├── installer/         # Instaladores gerados (.exe, .msi)
│   ├── package.json
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── README.md
├── docs/
│   ├── ARQUITETURA-DESKTOP.md
│   └── INSTALACAO-WINDOWS.md
└── README.md
```

## Como Compilar o Instalador Windows

### Pré-requisitos (apenas no computador de desenvolvimento)
- Node.js 18+
- Rust (https://rustup.rs/)
- Visual Studio Build Tools (para compilação no Windows)

### Passos
```powershell
cd "C:\IA Local\Concurso_Build\NEXTappPC\next-desktop"
.\scripts\build-desktop.bat
```

O instalador `.exe` será gerado em `installer/` ou `src-tauri\target-release\bundle\msi/`.

## Para o Usuário Final

1. Baixe o instalador `.exe` nas GitHub Releases.
2. Execute e siga as instruções.
3. Não é necessário instalar Node.js, Rust ou Python.

## Funcionalidades

Todas as funcionalidades do NEXT web estão preservadas:
- Dashboard, concursos, disciplinas, questões, simulados, planejamento, anotações, estatísticas, biblioteca
- Funcionamento offline com banco de dados local
- Backup e restauração de dados
- PWA instalável

## Documentação

- `docs/ARQUITETURA-DESKTOP.md` - Decisões técnicas
- `docs/INSTALACAO-WINDOWS.md` - Guia de instalação para usuários
- `next-desktop/README.md` - Guia do desenvolvedor desktop

## Licença

Uso pessoal - Plataforma NEXT
