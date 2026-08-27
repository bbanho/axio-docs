# axio-docs

Página de documentações da axio, publicada em **https://docs.axio.eng.br**.
Cada projeto é uma pasta (hoje: `ampla/` → `docs.axio.eng.br/ampla/`).

Este README é só uma **cola visual** — ele não aparece no site.

---

## As 3 tarefas que existem

### 1. Escrever/editar documentação
- Edite ou crie arquivos `.md`.
- Para **ver como fica** antes de publicar, rode no computador:
  ```bash
  npm install            # só na primeira vez
  npm run dev            # abre em http://localhost:5173
  ```

### 2. Publicar (subir para o ar)
O site é montado sozinho a partir do GitHub. Fluxo, **na ordem**:

1. **Subir o código para o GitHub** (só a primeira vez):
   - No github.com, em `axio-eng`, crie um repositório chamado `axio-docs` (vazio, sem README).
   - Na pasta deste projeto, rode:
     ```bash
     git remote add origin git@github.com:axio-eng/axio-docs.git
     git push -u origin main
     ```
   - Nas próximas vezes, só:
     ```bash
     ./publicar.sh "o que você mudou"
     ```

2. **Ligar o GitHub Pages** (só a primeira vez):
   - Repositório `axio-docs` → **Settings** → **Pages**.
   - Em **Build and deployment** → **Source**: escolha **GitHub Actions**.
   - O endereço temporário vira `axio-eng.github.io/axio-docs`.

3. **Criar o endereço bonito** (`docs.axio.eng.br`):
   - No **mesmo Settings → Pages**, em **Custom domain**, digite `docs.axio.eng.br` → **Save**.
   - O GitHub confirma dizendo que o DNS não está pronto ainda — normal.
   - No **Cloudflare** (zona `axio.eng.br`) → **DNS → Records**, crie:
     - **Type:** CNAME
     - **Name:** `docs`
     - **Target:** `axio-eng.github.io`
     - **Proxy status:** ligado (laranja)
   - Volte no GitHub → **Pages**, clique em **Enforce HTTPS** (deixa ativo).
   - Se o HTTPS demorar a "fechar", me chama que te passo o certificado de origem do Cloudflare (mesma receita do `nexus.axio.eng.br`).

Depois disso, **cada `git push` já publica o site sozinho** (o próprio GitHub monta e publica).

### 3. Rollback (voltar a versão anterior) — 1 clique
O GitHub guarda todas as versões publicadas. Para voltar:

1. Repositório `axio-docs` → **Settings** → **Pages** → seção **Deployments**.
2. Procura a versão anterior boa.
3. Clica nos três pontinhos `⋯` dela → **Roll back this deployment**.

O site volta na hora. Se preferir, o caminho mais bobo ainda: só **editar e publicar de novo** (sobrescreve o erro).

**Para desfazer tudo de vez** (se um dia não quiser mais o site):
- delete a pasta `axio-docs/` deste computador,
- no GitHub, delete o repositório `axio-docs`,
- no Cloudflare, delete o registro DNS `docs`. Feito.

---

## Regras rápidas (para não quebrar nada)
- Não apague o `public/CNAME` — é ele que segura o endereço `docs.axio.eng.br`.
- Cada projeto novo = uma **pasta nova** na raiz (`intra/`, `nexus/`...). Para o DNS, nada muda.
- Link novo no menu lateral vai no `.vitepress/config.mts`, sessão `sidebar`.