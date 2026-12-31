# Harem Paradise — Galeria

**Estado:** conceito aprovado; implementação ainda não iniciada.

## 1. Objetivo

Este repositório será um aplicativo independente cuja única finalidade é funcionar como a galeria de imagens de **Harem Paradise**, o jogo principal.

O jogador acessará a galeria por meio de um botão próprio dentro de Harem Paradise. Esse botão abrirá este projeto separado, que funciona como complemento do jogo principal.

## 2. Galeria e desbloqueio de imagens

A galeria exibirá as imagens disponíveis para o jogador. As imagens terão diferentes formas de desbloqueio, definidas pelo jogo principal:

- **Missões:** concluir missões específicas para liberar imagens.
- **Ouro:** comprar imagens usando a moeda obtida no jogo.
- **Conquistas:** liberar imagens ao cumprir objetivos e conquistas.

Esses são os métodos de desbloqueio definidos para o projeto. O progresso, os requisitos e a confirmação dos desbloqueios pertencem a Harem Paradise. A galeria deverá refletir quais imagens o jogador já desbloqueou e permitir visualizar esse conteúdo.

## 3. Relação com Harem Paradise

- **Harem Paradise** é o jogo principal e controla a experiência e os desbloqueios.
- O botão Galeria, dentro do jogo principal, abre este projeto independente.
- Este projeto é responsável pela interface e visualização das imagens.
- A forma técnica de abrir a galeria e compartilhar o estado dos desbloqueios entre os dois projetos será definida durante a implementação.

## 4. Escopo

O projeto é a galeria. Não terá história própria, combate, exploração, personagens controláveis, missões jogáveis ou progressão independente. Missões, compras com ouro e conquistas são mecanismos do jogo principal que concedem acesso às imagens; não são sistemas executados pela galeria.

## 5. Diretriz de desenvolvimento

Manter o projeto simples e concentrado na experiência de galeria. Não adicionar funcionalidades que desviem dessa finalidade.

As decisões técnicas e visuais serão tomadas quando necessárias, sem antecipar arquitetura ou recursos ainda não aprovados.
