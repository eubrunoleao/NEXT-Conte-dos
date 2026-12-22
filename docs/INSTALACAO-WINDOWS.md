# Instalação do NEXT — Windows

## Requisitos Mínimos

- Windows 10 ou Windows 11 (64 bits)
- 4 GB de RAM (recomendado 8 GB)
- 500 MB de espaço livre em disco
- Conexão com internet apenas para o primeiro uso e atualizações

## Como Instalar

### Opção A: Instalador .exe (Recomendado)

1. Baixe o arquivo `NEXT Setup 1.0.0.exe` na página de [Releases](https://github.com/eubrunoleao/NEXT/releases) do GitHub.
2. Execute o arquivo baixado.
3. Siga as telas do instalador:
   - Escolha a pasta de instalação (padrão: `C:\Arquivos de Programas\NEXT`)
   - Marque se deseja criar atalho na Área de Trabalho
   - Clique em **Instalar**
4. Ao concluir, o atalho do NEXT estará disponível no Menu Iniciar e na Área de Trabalho.

### Opção B: Versão Portátil (se disponível)

1. Baixe o arquivo ZIP da versão portátil nas Releases.
2. Extraia para qualquer pasta.
3. Execute `NEXT.exe` diretamente (não requer instalação).

## Primeira Execução

1. Clique no atalho "NEXT" na Área de Trabalho.
2. Na primeira tela, cadastre seu usuário (e-mail e senha).
3. O aplicativo estará pronto para uso. Todas as funcionalidades funcionam offline.

## Como Atualizar

1. O aplicativo verificará automaticamente se há uma nova versão ao abrir.
2. Se houver, será exibida uma notificação com a opção de atualizar.
3. Clique em **Atualizar** para baixar o instalador mais recente.
4. Execute o instalador baixado — seus dados pessoais serão preservados.
5. Alternativamente, acesse as [Releases do GitHub](https://github.com/eubrunoleao/NEXT/releases) e baixe manualmente.

## Como Desinstalar

1. Abra o **Painel de Controle** > **Programas e Recursos** (ou **Configurações > Aplicativos** no Windows 11).
2. Localize **NEXT** na lista.
3. Clique em **Desinstalar**.
4. Confirme a desinstalação.
5. Opcionalmente, exclua a pasta de dados do usuário em `%APPDATA%\NEXT` se desejar remover todos os dados locais.

## Backup e Restauração de Dados

### Backup
- No aplicativo, vá em **Configurações > Backup**.
- Clique em **Fazer Backup** para exportar seus dados em um arquivo `.json`.
- Salve o arquivo em local seguro (nuvem, pendrive, etc.).

### Restauração
- No aplicativo, vá em **Configurações > Backup**.
- Clique em **Restaurar** e selecione o arquivo de backup previamente salvo.
- Seus dados serão recuperados.

## Solução de Problemas

| Problema | Solução |
|----------|---------|
| O aplicativo não abre | Verifique se o WebView2 está instalado: https://aka.ms/WebViewBootstrapper |
| Erro ao instalar | Execute o instalador como Administrador |
| Dados não sincronizam | Verifique sua conexão com internet e as configurações do Supabase |
| Ícone não aparece | Reinicie o computador ou redefina o cache de ícones do Windows |

## Suporte

Para reportar problemas, abra uma issue no GitHub: https://github.com/eubrunoleao/NEXT/issues
