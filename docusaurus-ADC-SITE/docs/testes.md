---
title: Testes
---

# Testes

A aplicação tem testes automáticos feitos com [pytest](https://docs.pytest.org/).

Na raiz do repositório da aplicação, com o ambiente virtual ativo:

```bash
pip install pytest
pytest
```

| Pasta | O que verifica |
| --- | --- |
| `tests/captcha` | Desenho das imagens |
| `tests/captchas` | Desafios, menus e gravação dos CAPTCHAs |
| `tests/storage` | Base de dados e ficheiros PNG |
| `tests/user` | Contas, login e *passwords* |
| `tests/utils` | Cores e imagens no terminal |

O módulo da comunidade ainda não tem testes próprios.
