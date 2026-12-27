---
title: Base de dados
---

# Base de dados

A aplicação usa **SQLite**. O esquema está em `database/databasecode.sql` e é aplicado sempre que a aplicação arranca, sem apagar os dados existentes.

```mermaid
erDiagram
    user ||--o{ captchas : cria
    captchas_type ||--o{ captchas : classifica
    captchas ||--o{ captchas_image : tem
    user ||--o{ publicacao : publica
    captchas ||--o{ publicacao : origina
    publicacao ||--o{ publicacao_voto : recebe
    user ||--o{ publicacao_voto : vota
```

## Tabelas

| Tabela | Conteúdo |
| --- | --- |
| `user` | Contas, com o *hash* da *password* |
| `captchas_type` | Tipos: Texto, Emoji e Matemático |
| `captchas` | Nome, dificuldade, desafio e solução |
| `captchas_image` | Caminhos de imagens; prevista no esquema, mas ainda não preenchida pela aplicação |
| `publicacao` | CAPTCHAs partilhados na comunidade |
| `publicacao_voto` | *Likes* (1) e *dislikes* (-1) |

## Regras garantidas pela base de dados

- O *username* e o email são únicos.
- O nome de um CAPTCHA é único para cada utilizador.
- Cada utilizador só pode votar uma vez em cada publicação.
- Eliminar um CAPTCHA elimina também as suas publicações e votos.

O desafio e a solução são guardados em JSON:

```sql
SELECT name, difficulty, challenge_data, solution FROM captchas;
```
