# IA Novak

Protótipo visual estático da IA Novak, uma experiência de estudo guiado para listas em PDF com explicação passo a passo, dicas, vídeo e prática.

## Rodar localmente

```bash
npm run check
npm start
```

Depois abra:

```text
http://localhost:3000
```

## Publicar automaticamente pela Vercel via GitHub

A Vercel precisa ler uma branch que contém estes arquivos na raiz do projeto. Este repositório foi alinhado para usar a branch principal `main`.

Depois de configurar o remote do GitHub, envie a branch:

```bash
git push -u origin main
```

No painel da Vercel, confira:

- **Project → Settings → Git → Production Branch:** `main`.
- **Project → Settings → General → Root Directory:** vazio ou `./`.
- **Framework Preset:** `Other`.
- **Build Command:** vazio.
- **Output Directory:** vazio.

Depois de cada push na `main`, a Vercel deve criar um novo deploy automaticamente.


## Publicar usando apenas o GitHub Web

Se você só tem acesso ao GitHub pelo navegador, ainda dá para publicar. A Vercel está lendo o repositório `raulfbr/kilocodeTesting`, então o importante é que os arquivos do site estejam na branch `main` desse repositório.

No GitHub Web:

1. abra `https://github.com/raulfbr/kilocodeTesting`;
2. confirme que a branch selecionada é `main`;
3. clique em **Add file**;
4. escolha **Upload files** para enviar os arquivos prontos ou **Create new file** para criar cada arquivo manualmente;
5. garanta que estes arquivos fiquem na raiz do repositório: `index.html`, `styles.css`, `app.js`, `package.json`, `vercel.json`, `README.md` e `.gitignore`;
6. no final da página, clique em **Commit changes** diretamente na branch `main`;
7. volte na Vercel e clique em **Redeploy** no projeto `ianovak`, ou aguarde o deploy automático do GitHub.

Depois do commit pelo GitHub Web, o log da Vercel não deve mais mostrar apenas o commit inicial `0578847`. Ele deve mostrar o commit novo que contém `index.html`.

## Publicar pela Vercel CLI

Se preferir publicar manualmente pela CLI, rode em um terminal autenticado:

```bash
npx vercel login
npx vercel link --project ianovak
npx vercel deploy --prod
```

Também é possível usar um token sem login interativo:

```bash
VERCEL_TOKEN=seu_token npx vercel link --project ianovak --yes --token "$VERCEL_TOKEN"
VERCEL_TOKEN=seu_token npx vercel deploy --prod --token "$VERCEL_TOKEN"
```

Não coloque tokens no código, no README real com valor preenchido, nem em arquivos versionados.

## Diagnóstico se abrir 404 na Vercel

Se `https://ianovak.vercel.app/` mostrar 404, normalmente é um destes casos:

1. a Vercel está conectada em outra branch, por exemplo `main`, mas o código foi commitado apenas em `work`;
2. o repositório ainda não foi enviado para o GitHub;
3. o projeto da Vercel está apontando para outro repositório;
4. o **Root Directory** foi configurado para uma pasta que não contém `index.html`;
5. o último deploy falhou ou ficou sem arquivos estáticos.

Para este protótipo estático, a Vercel deve encontrar `index.html`, `styles.css`, `app.js` e `vercel.json` na raiz do projeto.
