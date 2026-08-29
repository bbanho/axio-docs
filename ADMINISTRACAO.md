# Administração do Arranjo de Publicação Axio (ADRs + Runbook)

> **Público-alvo:** futuros engenheiros e agentes que operarem a publicação em **`*.axio.eng.br`** via GitHub Pages.
> **Status:** vigente · **Última revisão:** 2026-08-29
> **Escopo deste repo:** `bbanho/axio-docs` — site central de documentação em `docs.axio.eng.br`.

---

## 1. Propósito

Este repositório é a **fonte de verdade operacional** para a publicação web da organização Axio.
Nele estão consolidados: (a) o site central de documentação, (b) a convenção de URLs, e (c) as
regras de operação para o mapeamento **subdomínio ⇄ repositório ⇄ GitHub Pages**.

O objetivo é que qualquer agente/engenheiro, ao receber a tarefa de "publicar X", consiga
decidir a topologia correta e executar sem re-derivar regras ambíguas.

---

## 2. Topologia de publicação (arquitetura vigente)

Existem **dois canais** de publicação, mutuamente exclusivos por domínio:

| Canal | Padrão de URL | Repositório de origem | Conteúdo |
|-------|--------------|----------------------|----------|
| **Aplicação** | `<repo>.axio.eng.br` | o próprio repo do app | build do app (ex.: Vite/React) |
| **Documentação** | `docs.axio.eng.br/<repo>` | este repo central `axio-docs` | estáticos das docs (agregadas) |

### 2.1 Regras de decisão

1. **App publicado** → repassar o repo do app para Pages no subdomínio próprio
   `<repo>.axio.eng.br` (ex.: `frete.axio.eng.br`).
2. **Docs de um repo público** → colocar os estáticos em `docs.axio.eng.br/<repo>`
   (ex.: `docs.axio.eng.br/frete`).
3. **Repo privado com docs** → compilar estaticamente e **publicar em um repo público**
   `repo-static`; o conteúdo é agregado em `docs.axio.eng.br/repo-name`. A pasta
   `<repo-name>/` neste repo central é o destino do build.

> **Invariante:** a documentação **não** é servida a partir do repo de origem do app.
> O único ponto que aceita custom domain para docs é este repo central (`axio-docs`).

### 2.2 Tabela de endpoints atuais

| Endpoint | Tipo | Repo de origem | Workflow | CNAME | Status |
|----------|------|----------------|----------|-------|--------|
| `docs.axio.eng.br` (índice) | docs | `axio-docs` | `.github/workflows/pages.yml` | `docs.axio.eng.br` | ✅ live |
| `docs.axio.eng.br/ampla` | docs | `axio-docs/ampla` (migrado de `infointra-docs`) | idem | — | ✅ live |
| `docs.axio.eng.br/frete` | docs | `axio-docs/frete` | idem | — | ✅ live |
| `frete.axio.eng.br` | app | `bbanho/frete` | `.github/workflows/pages.yml` | `frete.axio.eng.br` | ⏳ DNS pendente no CF |

---

## 3. ADR-001 — GitHub Pages como provedor (decisão de arquitetura)

**Contexto:** centralizar subdomínios da organização em infraestrutura administrável e gratuita,
sem manter servidor próprio.

**Decisão:** usar **GitHub Pages** (`bbanho.github.io`) como único origin de `*.axio.eng.br`,
com **Cloudflare** como CDN/DNS (proxy). O site central de docs é um único repo Pages.

**Consequências:**
- ⚠️ **Um repo Pages ⇒ um custom domain.** Não é possível servir múltiplos subdomínios
  custom a partir de um único repo. Isso é o que força a existência do repo central `axio-docs`
  para agregar todas as docs sob `docs.axio.eng.br/<repo>`.
- Aplicações ganham subdomínio próprio pois cada uma é um Pages separado.
- HTTPS é provido automaticamente (GitHub + Cloudflare).

---

## 4. Contrato de configuração (contract)

### 4.1 GitHub Pages — `build_type`

| Modo | Uso |
|------|-----|
| `workflow` | **Padrão escolhido.** Deploy via `.github/workflows/pages.yml` + `deploy-pages` action. |
| `legacy` | Não usar. (Foi o modo antigo do `infointra-docs`; descontinuado para este arranjo.) |

> Configurar sempre via API: `PUT /repos/{owner}/{repo}/pages -f build_type=workflow`.
> Inabilitado por padrão em repo recém-criado — habilitar antes do primeiro deploy.

### 4.2 Custom domain (CNAME)

- O arquivo **`CNAME`** (raiz do repo) declara o domínio do Pages a cada deploy.
- **Atenção:** para `build_type=workflow`, o domínio estático do deploy deve estar dentro do
  artefato publicado **OU** configurado via API Pages (`cname`). Após configurar via API, o
  artefato não precisa conter o `CNAME`.
- Domínio **novo** (nunca usado) exige **verificação**:
  - Se o domínio **raiz** (`axio.eng.br`) já é verificado na conta, um subdomínio **já usado**
    transfere imediatamente (ex.: `docs`).
  - Um subdomínio **inédito** (ex.: `frete`) exige DNS CNAME resolvendo para
    `bbanho.github.io` **ou** TXT de desafio `_github-pages-challenge-<user>.<subdomain>`.

### 4.3 Workflow canônico

Cada repo Pages usa o mesmo padrão de 7 passos:
`checkout → (setup-node + install) → build → configure-pages → upload-pages-artifact → deploy-pages`.
Ver `.github/workflows/pages.yml` deste repo (docs) e do repo `frete` (app).

---

## 5. DNS — Cloudflare (DNS RECORDS)

Domínio raiz: **`axio.eng.br`** (proxy laranja = "Proxied" recomendado).

| Tipo | Nome | Conteúdo | Proxy |
|------|------|----------|-------|
| CNAME | `docs` | `bbanho.github.io` | ☁️ Proxied |
| CNAME | `frete` | `bbanho.github.io` | ☁️ Proxied |

> Verificação TXT de domínio novo (quando o GitHub pedir):
> Nome: `_github-pages-challenge-bbanho.<subdomain>` · Tipo: `TXT` · Conteúdo: valor do desafio da UI.

---

## 6. Runbook de operação

### 6.1 Adicionar docs de um novo repo (padrão)

1. Compilar estáticos com `base /<repo>/` (VitePress: `npm run build -- --base /<repo>/`).
2. Copiar para `axio-docs/<repo>/` (ex.: `cp -r .vitepress/dist/* axio-docs/<repo>/`).
3. Adicionar entrada no `index.html` (bloco JSON `repos`).
4. `git add -A && git commit && git push` → workflow publica em ~1 min.

### 6.2 Publicar um app no subdomínio próprio

1. No repo do app: adicionar workflow canônico com `npm run build` → artefato `dist`.
2. Adicionar/declarar `CNAME` = `<repo>.axio.eng.br`.
3. Habilitar Pages `build_type=workflow` via API: `gh api -X PUT repos/<o>/<r>/pages -f build_type=workflow`.
4. Configurar DNS CNAME no Cloudflare (seção 5).
5. Atribuir domínio: `gh api -X PUT repos/<o>/<r>/pages -f cname=<repo>.axio.eng.br`.
   - Se o DNS já resolve, o GitHub auto-verifica. Senão, resolver TXT do desafio.

### 6.3 Migrar docs de um repo antigo para o central

1. Copiar estáticos para `axio-docs/<repo>/` (preservar base URLs absolutas `/<repo>/`).
2. No repo antigo: `git rm CNAME` (libera o domínio) e reescrever README apontando para o central.
3. Reatribuir o domínio ao `axio-docs` (ver 6.2 passo 5) — a transferência é imediata quando o
   domínio já era verificado na conta.

### 6.4 Proibições

- ❌ Não servem docs a partir do Pages do repo de origem do app.
- ❌ Não usam `build_type=legacy`.
- ❌ Não atribuem `docs.axio.eng.br` a outro repo que não `axio-docs`.
- ❌ Não removem o CNAME de um repo sem migrar o conteúdo antes (evita 404 em produção).

---

## 7. Histórico de migração

| Data | Mudança |
|------|---------|
| 2026-08-29 | Criado `bbanho/axio-docs` como site central. Applied `docs.axio.eng.br`. |
| 2026-08-29 | Migrado conteúdo `ampla` de `infointra-docs` → `axio-docs`. Removido CNAME de `infointra-docs` (domínio liberado). |
| 2026-08-29 | Repo `frete`: workflow build+Pages habilitado; `frete.axio.eng.br` declarado (DNS pendente). |
| 2026-08-29 | `infointra-docs` desativado como Pages custom (mantido como histórico). |

---

## 8. SSOT e onde procurar

- **Este arquivo**: regras de decisão e topologia. Leia antes de qualquer operação.
- **README.md**: quick-start.
- **index.html**: catálogo ativo de repos (JSON embutido) — a fonte para o índice público.
- **.github/workflows/pages.yml**: contrato de deploy deste repo.
- Manual de referência GitHub: `configuring-a-custom-domain-for-your-github-pages-site`.
