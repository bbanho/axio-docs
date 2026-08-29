# Pdv

Documentação da estrutura de UI desacoplada da plataforma Axio.

> **Convenção de endereçamento:** `docs.axio.eng.br/pdv` (quando gerada a documentação e rodado o pipeline do repo `pdv`). Cada repo de docs usa `base: '/pdv/'` no VitePress. O deploy deste repo está em `https://nexus.axio.eng.br/pdv/`.

> **Reserva de domínio:** `docs.axio.eng.br` já é do repo `axio-docs`. Para expor em `docs.axio.eng.br/pdv` sem conflitos, usa-se rota de path no Cloudflare (`docs.axio.eng.br/pdv/* → axio-eng.github.io/pdv/`) ou consolida-se como pasta no `axio-docs` (modelo `/pdv/`).

## Visão geral

A estrutura desacopla propósito e regra de negócio da estrutura básica de UI (pagamentos, listas, grids, wizard). Os quatro primitivos são:

- `StepFlow` — wizard genérico
- `EntityList` — lista genérica com busca/filtro
- `DataGrid` — tabela genérica
- `PaymentSelector` — seletor de forma de pagamento

## Convenção

- **Documentação:** `docs.axio.eng.br/pdv` — publicada via GitHub Actions a partir deste repo.
- **Aplicação:** `{repo}.axio.eng.br/` (ex.: `pdv.axio.eng.br/`), independente da documentação.

Para adicionar uma nova página:

1. Crie um arquivo, ex.: `pdv/pagamentos.md`
2. No topo do arquivo, adicione:

   ```md
   ---
   title: Pagamentos
   ---
   ```

3. Adicione o link no menu lateral em `.vitepress/config.mts`:

   ```ts
   { text: 'Pagamentos', link: '/pdv/pagamentos' },
   ```