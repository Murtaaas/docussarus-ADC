---
title: Arquitetura
---

# Arquitetura

O Captcha Maker é uma aplicação de consola em Python, dividida em pacotes com responsabilidades separadas. A única dependência externa é o [Pillow](https://python-pillow.github.io/), usado para desenhar as imagens.

```mermaid
flowchart TD
    main[main.py: menu principal] --> user[user: contas e login]
    main --> captchas[captchas: gestão e desafios]
    main --> community[community: publicações e votos]
    captchas --> captcha[captcha: desenho da imagem]
    captchas --> files[storage: ficheiros PNG]
    user --> db[(SQLite)]
    captchas --> db
    community --> db
```

## Pastas

```text
client/src/
├── main.py       Ponto de entrada: login e menu principal
├── user/         Contas, login e hashing de passwords
├── captchas/     Criar, ver, editar, eliminar e resolver CAPTCHAs
├── captcha/      Desenho das imagens com Pillow
├── community/    Publicações e votos
├── storage/      Ligação à base de dados e gravação de imagens
├── config/       Tamanhos, cores e pastas
└── utils/        Cores aleatórias e imagens no terminal
database/         Esquema SQL e base de dados local
tests/            Testes, com a mesma organização de client/src
```

## Percurso de um CAPTCHA

```mermaid
sequenceDiagram
    actor U as Utilizador
    participant C as criar.py
    participant D as desafios.py
    participant R as repositorio.py
    U->>C: nome, dificuldade e tipo
    C->>D: gerar desafio
    D-->>C: desafio e solução
    C->>D: resolver
    D->>U: pergunta
    U-->>D: resposta
    C->>R: guardar
    R-->>U: CAPTCHA criado
```

## Configuração

Os valores principais estão em `client/src/config/settings.py`:

| Parâmetro | Valor | Significado |
| --- | --- | --- |
| `IMAGE_WIDTH` × `IMAGE_HEIGHT` | 200 × 80 | Tamanho mínimo da imagem, em píxeis |
| `CAPTCHA_FONT_SIZE` | 36 | Tamanho da letra |
| `STRIKE_LINES` | 4 | Número de traços |
| `DOWNLOADS_DIR` | `None` | Usa a pasta de transferências do utilizador |
