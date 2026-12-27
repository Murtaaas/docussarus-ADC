---
title: Contas e início de sessão
---

# Contas e início de sessão

Cada utilizador tem a sua conta e só gere os CAPTCHAs que criou.

## Criar conta

No menu de entrada, escolhe **2 - Create Account**. A aplicação pede:

| Campo | Regra |
| --- | --- |
| *Username* | Obrigatório e único |
| Email | Formato válido e único; é guardado em minúsculas |
| *Password* | Pelo menos 6 caracteres |

## Iniciar sessão

Escolhe **1 - Log In** e indica o *username* e a *password*. Enquanto escreves a *password*, os caracteres não aparecem no ecrã.

## Como protegemos as *passwords*

A *password* nunca é guardada em texto simples. A aplicação guarda um *hash* PBKDF2-SHA256, com 600 000 iterações e um *salt* aleatório de 16 bytes para cada conta.

<details>
<summary>Porque é que a mensagem de erro não diz o que falhou?</summary>

A mensagem é sempre `Invalid username or password.`, quer o *username* não exista, quer a *password* esteja errada. A aplicação faz também o mesmo cálculo nos dois casos, para que o tempo de resposta não revele se a conta existe.

</details>
