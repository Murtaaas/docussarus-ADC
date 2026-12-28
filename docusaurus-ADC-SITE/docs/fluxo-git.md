---
title: Fluxo de trabalho com Git
---

# Fluxo de trabalho com Git

Todo o trabalho passa por ramos e *pull requests*. A regra é não fazer commits diretamente no `main` nem no ramo de integração.

```mermaid
flowchart LR
    F[feature/nome] -->|pull request| D[develop ou dev]
    D -->|versão estável| M[main]
```

O ramo de integração chama-se `develop` no repositório da aplicação e `dev` no repositório do site.

## Contribuir para a aplicação

1. Atualiza o ramo de integração e cria o teu:

   ```bash
   git switch develop
   git pull
   git switch -c feature/nome-da-funcionalidade
   ```

2. Faz commits pequenos, com mensagens que expliquem a alteração:

   ```bash
   git add ficheiro.py
   git commit -m "feat: descreve a funcionalidade"
   ```

3. Envia o ramo e abre um *pull request* para `develop`:

   ```bash
   git push -u origin feature/nome-da-funcionalidade
   ```

## Prefixos das mensagens

| Prefixo | Uso |
| --- | --- |
| `feat` | Funcionalidade nova |
| `fix` | Correção |
| `docs` | Documentação |
| `test` | Testes |
| `refactor` | Reorganização sem mudar o comportamento |
| `chore` | Manutenção |
