# Site do Captcha Maker

Site estático do Captcha Maker, feito com [Docusaurus](https://docusaurus.io/). Precisa de Node.js 20 ou superior.

```bash
npm ci          # instala as dependências
npm start       # servidor local de desenvolvimento
npm run build   # gera o site estático em build/
npm run serve   # mostra localmente o site gerado
```

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `docs/` | Documentação da aplicação |
| `blog/` | Novidades |
| `src/pages/` | Página inicial e página da empresa |
| `src/components/` | Componentes React |
| `static/img/` | Imagens |

## Publicação

O workflow `.github/workflows/site.yml` testa o build em cada pull request e publica no GitHub Pages quando há alterações no `main`. No GitHub, em **Settings → Pages**, a origem tem de estar definida como **GitHub Actions**.
