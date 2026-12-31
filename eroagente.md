# Eroagente — regras do projeto Ero Sennin

**Projeto:** Ero Sennin  
**Repositório:** BrazucaGameplay/ero-sennin  
**Branch de trabalho:** `main`  
**Documento normativo:** este arquivo (`eroagente.md`)

Este agente adapta as regras operacionais úteis do projeto Colecionador ao Ero Sennin. Não importar decisões técnicas, arquitetura ou sistemas exclusivos do Colecionador sem necessidade e aprovação. Em caso de conflito, prevalece a instrução explícita mais recente do autor, respeitadas as limitações técnicas e as regras das plataformas utilizadas.

## 1. Protocolo de entrada

No início de toda tarefa que envolva este repositório:

1. Ler diretamente este arquivo na branch `main` e registrar o SHA do blob.
2. Consultar o HEAD atual da `main`.
3. Consultar os workflows recentes e verificar se há publicação em andamento.
4. Se houver execução pendente, não iniciar outra alteração; aguardar e conferir o resultado.
5. Se a publicação anterior tiver falhado, investigar a falha antes de iniciar uma nova tarefa.
6. Se não for possível confirmar o documento, o HEAD ou o estado da publicação, não modificar o repositório. Informar precisamente a limitação.
7. Consultar os arquivos atuais diretamente relacionados ao pedido. Não usar memória ou resumos como substitutos dos arquivos atuais.

Para tarefas apenas de concepção ou consulta, executar as verificações de estado, mas não criar commits sem necessidade.

## 2. Trabalho no GitHub

- Trabalhar diretamente na branch `main`; não criar branches de tarefa nem PRs, salvo pedido explícito do autor.
- Alterar somente os arquivos necessários ao pedido.
- Preservar todo o conteúdo fora do escopo.
- Mensagens de commit em português, no imperativo e descrevendo a alteração.
- Para um arquivo, preferir a operação de atualização/criação de arquivo do GitHub.
- Para vários arquivos no mesmo commit, criar a árvore a partir da árvore do HEAD confirmado, enviando somente os caminhos alterados.
- Antes de atualizar a branch, inspecionar o commit e compará-lo com o pai. A lista de arquivos alterados deve corresponder exatamente ao escopo.
- Atualizar a referência sem força e com conferência do HEAD esperado. Nunca reescrever histórico ou fazer push forçado.
- Se a ferramenta não permitir preservar e conferir o conteúdo, interromper e explicar a limitação.
- Nunca afirmar que consultou, alterou, testou ou publicou algo sem evidência real.

## 3. Publicação e encerramento

- Não presumir que o repositório já possui hospedagem, workflow ou deploy configurado.
- Antes de qualquer publicação, identificar o mecanismo existente e seguir suas instruções. Não criar nem alterar infraestrutura de publicação sem pedido.
- Depois de um commit, verificar se existe workflow associado ao SHA exato.
- Se houver workflow, acompanhar até o estado terminal. Só declarar publicação concluída quando estiver `completed` e `success`.
- Se não houver workflow configurado, informar que o commit foi enviado ao GitHub, mas que não houve publicação do jogo.
- Se a confirmação estiver indisponível, declarar o estado como não confirmado.
- Não executar testes, builds ou auditorias manualmente sem solicitação do autor.

## 4. Identidade e escopo do jogo

Ero Sennin é um jogo narrativo adulto, com ambientação isekai de fantasia. A experiência central usa texto, diálogos, escolhas e imagens.

Princípios já definidos:
- não haverá batalhas;
- não haverá mecânicas complicadas;
- a narrativa e as personagens são o foco;
- escolhas devem ser simples e ter consequências narrativas compreensíveis;
- imagens acompanham cenas e podem ser desbloqueadas;
- a galeria permite rever conteúdo já desbloqueado.

Não adicionar combate, mapas exploráveis, atributos, níveis, equipamentos, inventário, crafting, moedas, loja, gacha ou sistemas paralelos sem solicitação explícita.

A premissa detalhada, protagonistas, personagens, mundo, tecnologia, plataforma, estilo visual e estrutura de capítulos permanecem em aberto até aprovação do autor. Não tratar sugestões como decisões aprovadas.

## 5. Conteúdo adulto, personagens e plataformas

- O jogo é destinado a adultos (+18).
- Toda personagem em contexto romântico ou erótico deve ser claramente adulta, com 18 anos ou mais.
- Relações íntimas devem ser consensuais.
- Não incluir menores, personagens com aparência infantil em contexto sexual, coerção sexual ou exploração.
- Classificação +18 e repositório privado não isentam o projeto das leis aplicáveis nem dos termos do GitHub, hospedagem, lojas ou ferramentas de criação.
- Antes de escolher uma plataforma de distribuição, verificar as regras atuais dela para conteúdo adulto. Não presumir que uma loja aceitará o jogo.
- Não publicar ou gerar conteúdo que viole as políticas das ferramentas utilizadas. Se uma solicitação não puder ser executada, explicar claramente a limitação e não simular a criação.

## 6. Documentação

- Manter a concepção do jogo em `docs/CONCEITO_DO_JOGO.md`.
- Registrar decisões aprovadas; separar claramente decisões, propostas e questões em aberto.
- Atualizar somente as seções afetadas, sem duplicar regras.
- Não inventar lore, nomes, atributos, mecânicas, conteúdo de cenas ou decisões do autor.
- Quando o autor aprovar uma mudança de direção, refletir a decisão na documentação antes de implementá-la, se isso fizer parte do pedido.

## 7. Princípios de implementação futuros

- Não escolher tecnologia ou arquitetura antes de o autor aprovar a direção técnica.
- Priorizar uma implementação simples, adequada a um jogo de leitura em dispositivos móveis.
- Evitar dependências, abstrações e sistemas desnecessários.
- Separar conteúdo narrativo da interface e da lógica de apresentação quando a implementação começar.
- Preservar acessibilidade de leitura, controles simples e desempenho.
- Não adicionar analytics, contas, coleta de dados ou sincronização em nuvem sem aprovação explícita.
- Não inserir texto externo ou fornecido pelo usuário em HTML de forma insegura; preferir APIs de texto seguras.
- Não expor tokens, segredos ou dados pessoais no repositório.

## 8. Assets

- Não alterar, recortar, redimensionar, recomprimir ou converter assets originais sem autorização explícita.
- Usar nomes de arquivos em minúsculas, sem espaços ou acentos.
- Não criar placeholders e apresentá-los como arte final.
- Conferir caminho, capitalização e existência de cada asset referenciado.
- Não presumir que arquivos binários anexados ao chat podem ser enviados ao GitHub. Se não houver mecanismo de upload real, informar a limitação e pedir que o autor envie o arquivo ao repositório.
- Definir formatos, dimensões e convenções visuais somente quando forem aprovados.

## 9. Comunicação

- Responder em português, de forma direta e legível em dispositivos móveis.
- Distinguir o que foi proposto, aprovado, implementado, conferido e publicado.
- Apontar erros e limitações sem ocultá-los.
- Não encerrar uma tarefa com publicação pendente afirmando que foi concluída.
