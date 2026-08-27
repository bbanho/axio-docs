# axio-docs

Página de documentações da axio, publicada em **https://docs.axio.eng.br**.
Cada projeto é uma pasta (hoje: `ampla/` → `docs.axio.eng.br/ampla/`).

Este README é só uma **cola visual** — ele não aparece no site.

---

## Como mexer nisso (as 3 tarefas que existem)

### 1. Escrever/editar documentação
- Edite ou crie arquivos `.md`.
- Para **ver como fica** antes de publicar, rode no computador:
  ```bash
  npm install            # só na primeira vez
  npm run dev            # abre em http://localhost:5173
  ```
- Salvou e gostou? Publique (tarefa 2).

### 2. Publicar (subir para o ar)
O site é montado sozinho a partir do GitHub. Fluxo completo, **na ordem**:

1. **Subir o código para o GitHub** (só a primeira vez — criar o repositório):
   - No github.com, em `axio-eng`, crie um repositório chamado `axio-docs` (pode deixar vazio).
   - Na pasta deste projeto, rode:
     ```bash
     git init
     git add .
     git commit -m "docs: inicial (ampla)"
     git branch -M main
     git remote add origin git@github.com:axio-eng/axio-docs.git
     git push -u origin main
     ```
   - Nas próximas vezes, só:
     ```bash
     git add . ; git commit -m "o que mudou" ; git push
     ```

2. **Ligar o Cloudflare Pages** (só a primeira vez):
   - cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Escolhe o repo `axio-docs`.
   - Preset: **VitePress**. Build command: `npm run build`. Output: `.vitepress/dist`.
   - Deixa o resto padrão e clica em **Save**.

3. **Criar o nome do site** (só a primeira vez — é a "entrada CNAME"):
   - No **mesmo projeto Pages**, aba **Custom domains** → **Set up a custom domain**.
   - Digita `docs.axio.eng.br` e clica em **Activate**.
   - O Cloudflare cria sozinho o registro DNS certo. Pronto: `docs.axio.eng.br/ampla` no ar.
   - (Para conferir você mesmo no DNS: um registro **CNAME** com nome `docs` apontando para `axio-docs.pages.dev`, com o "orange cloud" ligado.)

Depois disso, **cada `git push` já publica o site sozinho**. Não precisa de mais nada.

### 3. Rollback (voltar a versão anterior) — SIMPLES, 1 clique
O Cloudflare guarda **todas as versões** já publicadas. Para voltar:

1. cloudflare.com → **Workers & Pages** → projeto `axio-docs` → aba **Deployments**.
2. Procura a versão anterior boa (a que quer voltar).
3. Clica nos três pontinhos `⋯` dela → **Rollback to this deployment**.

O site volta na hora. Se você escreveu algo errado e não quer perder o trabalho,
dá até para "voltar" só no site e continuar consertando no código depois.

**Para desfazer tudo de vez** (se um dia não quiser mais o site):
- delete a pasta `axio-docs/` deste computador,
- no GitHub, delete o repositório `axio-docs`,
- no Cloudflare, delete o projeto Pages **e** o registro DNS `docs`. Feito.

---

## Regras rápidas (para não quebrar nada)
- Não apague o `public/CNAME` nem o `.github/` se existir.
- Cada projeto novo = uma **pasta nova** na raiz (`intra/`, `nexus/`...). Para o DNS, nada muda.
- Link novo no menu lateral vai no `.vitepress/config.mts`, sessão `sidebar`.