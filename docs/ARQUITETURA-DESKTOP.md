# Arquitetura Desktop — NEXT

## 1. Tecnologia Escolhida: Tauri 2

### Comparativo Tauri vs Electron

| Critério | Tauri 2 | Electron | Decisão |
|----------|---------|----------|---------|
| Consumo de RAM | Baixo (~50-100 MB) | Alto (~200-500 MB) | Tauri |
| Tamanho do instalador | Pequeno (~5-15 MB) | Grande (~80-150 MB) | Tauri |
| Tempo de inicialização | Rápido | Mais lento | Tauri |
| Compatibilidade com Next.js estático | Excelente (serve arquivos estáticos) | Excelente | Empate |
| Integração Windows | WebView2 (já no SO) | Chromium próprio | Tauri |
| Facilidade de manutenção | Simples (Rust + WebView) | Mais complexo (Node + Chromium) | Tauri |
| Segurança | Capabilities granulares, sandbox | Mais permissivo por padrão | Tauri |
| Distribuição GitHub | .exe, .msi via tauri-build | .exe via electron-builder | Empate |

### Justificativa Técnica

O Tauri 2 foi selecionado porque:

1. **O frontend já é estático** (Next.js `output: "export"`), então não há necessidade de um servidor Node.js rodando em segundo plano. O Tauri serve os arquivos HTML/JS/CSS diretamente via WebView2 do Windows.
2. **Baixo consumo de recursos** é crítico para um aplicativo de estudos que pode ficar aberto por longos períodos.
3. **Instalador nativo Windows** (.exe e .msi) sem exigir que o usuário final instale Node.js ou Rust.
4. **WebView2 já está presente** na maioria dos Windows 10/11, reduzindo o tamanho do instalador.

## 2. Estrutura de Dados Local

O NEXT Desktop utiliza:

- **SQLite** (via Rust `rusqlite` ou `sqlx`) para armazenamento local de:
  - Sessões de estudo
  - Questões respondidas
  - Anotações
  - Configurações do usuário
  - Metas e cronogramas
- **Supabase** (opcional) para sincronização na nuvem, se o usuário configurar.

## 3. Conector do Repositório de Conhecimento

Uma camada independente (`KnowledgeRepositoryConnector`) será implementada em Rust para:

- Consultar versão do repositório GitHub
- Baixar conteúdos (editais, questões, disciplinas)
- Verificar integridade por hash SHA-256
- Manter cache local
- Funcionar offline com os conteúdos já baixados

Este conector está **preparado mas não implementado com endereço definitivo** (conforme requisito do projeto).

## 4. Atualizações

- Verificação de novas versões via GitHub Releases API
- Download do instalador atualizado
- Verificação de integridade (SHA-256)
- Preservação de dados pessoais durante atualização
- Atualização só com consentimento do usuário

## 5. Segurança

- Nenhuma chave de API no frontend
- Validação de entradas
- Arquivos baixados tratados como dados (não executados)
- RLS no Supabase (se usado)
- Capabilities do Tauri restritas ao necessário

## 6. Distribuição

- GitHub Releases com instalador .exe
- GitHub Actions para build automático
- Hash SHA-256 para verificação de integridade
