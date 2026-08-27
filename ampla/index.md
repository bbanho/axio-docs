# Ampla

Documentação do Ampla Vendas.

> Seção nova? É só criar um arquivo `.md` nesta pasta — ele vira uma página
> em `docs.axio.eng.br/ampla/` automaticamente.

## Visão geral

(explicação do que é o projeto — escrever aqui)

## Primeiros passos

1. (passo 1)
2. (passo 2)
3. (passo 3)

Para adicionar uma página nova:

1. Crie um arquivo, ex.: `ampla/instalacao.md`
2. No topo do arquivo, adicione:
   ```md
   ---
   title: Instalação
   ---
   ```
3. Adicione o link no menu lateral em `.vitepress/config.mts`:
   ```ts
   { text: 'Instalação', link: '/ampla/instalacao' },
   ```