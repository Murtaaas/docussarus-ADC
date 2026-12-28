---
title: Perguntas frequentes
---

# Perguntas frequentes

<details>
<summary>A aplicação tem interface gráfica?</summary>

Não. O Captcha Maker funciona apenas na consola de texto.

</details>

<details>
<summary>Preciso de ligação à Internet?</summary>

Só para clonar o repositório e instalar o Pillow. Depois disso, a aplicação funciona localmente.

</details>

<details>
<summary>Aparece "No module named src". O que faço?</summary>

Estás na pasta errada. Entra em `client` e volta a arrancar:

```bash
cd client
python -m src.main
```

</details>

<details>
<summary>Porque é que o meu CAPTCHA não aparece no menu das imagens?</summary>

Só os CAPTCHAs de texto têm imagem. Os de emoji e os matemáticos são mostrados em texto.

</details>

<details>
<summary>Onde ficam os meus dados?</summary>

No ficheiro `database/db.sqlite`, dentro da pasta da aplicação. Se o apagares, perdes todas as contas e CAPTCHAs.

</details>

<details>
<summary>Esqueci-me da password. Posso recuperá-la?</summary>

Não. A aplicação ainda não tem recuperação de *password*.

</details>

<details>
<summary>Posso usar estes CAPTCHAs para proteger um site?</summary>

Não é recomendado. É um projeto académico e não foi testado contra resolução automática.

</details>
