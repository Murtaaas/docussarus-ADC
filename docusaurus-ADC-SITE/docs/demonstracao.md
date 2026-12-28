---
sidebar_position: 2
title: Demonstração e Arranque
---

# Demonstração e Como Usar 💻

Segue os passos abaixo para pôr o **Captcha Maker** a funcionar no teu computador.

---

## Pré-requisitos

Antes de começar, garante que tens instalado:
* **Python 3.10+**
* **Git** (para clonar o repositório)

---

## Guia Rápido de Arranque

1. **Clona o repositório da aplicação:**
   ```bash
   git clone https://github.com/alexnoobpt/ADC-Capchas-GEN.git
   cd ADC-Capchas-GEN
   ```

2. **Cria e ativa um ambiente virtual:**

   No Windows:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```

   No Linux ou macOS:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. **Instala as dependências:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Arranca a aplicação a partir da pasta `client`:**
   ```bash
   cd client
   python -m src.main
   ```

:::note Base de dados
A base de dados SQLite é criada automaticamente no primeiro arranque, em `database/db.sqlite`.
:::

---

## A aplicação em ação

Ao arrancar, a aplicação mostra o menu de entrada. Escolhe a opção **2** para criar uma conta e depois a opção **1** para iniciar sessão.

![Menu de entrada, com as opções Log In, Create Account e Exit](/img/prints/menu-principal.png)

Com a sessão iniciada, escolhe **2. Gerir CAPTCHAs** e depois **1. Criar Captcha**. Indica o nome, a dificuldade e o tipo, e resolve o desafio apresentado.

![Criação de um CAPTCHA matemático no terminal](/img/prints/captcha-exemplo.png)

Para veres todas as opções, consulta o guia [Criar um CAPTCHA](./criar-captcha.mdx).
