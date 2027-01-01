# Organização dos assets

## Estrutura

- `waifus/portraits/`: artes originais de personagens waifu, uma imagem por arquivo.
- `waifus/catalog.json`: catálogo central com IDs estáveis, nomes de exibição e caminhos das artes.
- `gallery/featured/`: imagens de destaque da galeria que não pertencem ao catálogo de retratos.
- `ui/loading/`: arte usada exclusivamente na tela de carregamento.

## Regras

- Não editar nem recomprimir os arquivos originais durante a organização.
- Usar nomes de arquivo em minúsculas, sem espaços, acentos ou sufixos de upload.
- Referenciar imagens pelo caminho relativo à raiz do site.
- O catálogo descreve identidade e localização dos assets. Não determina desbloqueios, preços ou requisitos: esses estados pertencem ao jogo principal.
- IDs do catálogo devem permanecer estáveis mesmo que o nome de exibição mude.
- Novas artes de waifu devem entrar em `waifus/portraits/` e ser registradas em `waifus/catalog.json`.
