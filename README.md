# Axio Docs

Documentação central de todos os repositórios públicos da Axio, publicada em **docs.axio.eng.br** (GitHub Pages).

> 📘 **Para operação formal e decisões de arquitetura (ADR + runbook), leia [`ADMINISTRACAO.md`](./ADMINISTRACAO.md).**
> É a fonte de verdade para futuros agentes/engenheiros sobre topologia, DNS, GitHub Pages e runbooks.

## Convenção de URLs

| Padrão | Exemplo | Descrição |
|--------|---------|-----------|
| `docs.axio.eng.br/<repo>` | `docs.axio.eng.br/frete` | Documentação de um repositório |
| `<repo>.axio.eng.br` | `frete.axio.eng.br` | Aplicação publicada a partir do próprio repo |

### Repos privados
Quando o repositório é **privado**, o build de arquivos estáticos é feito e um **novo repositório público** `repo-static` é criado, publicado sob `docs.axio.eng.br/repo-name`.

## Como adicionar/atualizar a documentação de um repo

1. A documentação é servida como **conteúdo estático** a partir desta pasta raiz.
2. Crie (ou atualize) uma pasta por repositório, ex.: `frete/`, contendo o HTML/index gerado.
3. Atualize `index.html` (bloco JSON `repos`) para incluir/editar a entrada do repositório (nome, descrição e link).
4. Commit e push para `main` → o workflow `pages.yml` publica automaticamente.

> Caso prefira servir as docs direto do repo de origem, publique cada repo via Pages no próprio subdomínio `repo.axio.eng.br` e adicione aqui apenas o link.

## Deploy

- Workflow: `.github/workflows/pages.yml`
- Publica tudo da raiz do repo em `docs.axio.eng.br`
- Custom domain via arquivo `CNAME` = `docs.axio.eng.br`

## Cloudflare

O domínio `docs.axio.eng.br` deve ter um record CNAME apontando para `bbanho.github.io` (com proxy habilitado).
