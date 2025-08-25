# 💸 Calculadora de Orçamento Pessoal

App web simples para você registrar **rendas**, **despesas**, definir **meta de economia** e visualizar a distribuição por **categoria** — tudo salvo no seu navegador (LocalStorage). Código aberto e pronto para publicar no GitHub Pages.

## ✨ Recursos
- Adição/remoção de **rendas** e **despesas** com **categoria**.
- **Resumo**: saldo mensal, taxa de poupança e meta.
- **Gráfico** de pizza por categoria (Chart.js via CDN).
- **Exportar/Importar** dados em `.json`.
- **Zerar** todos os dados (com confirmação).
- Interface responsiva e acessível.
- 100% local — **sem backend**.

## 🚀 Como rodar
1. Baixe o projeto (ou clone).
2. Abra o arquivo `index.html` no navegador.
3. Pronto! Os dados ficam salvos no seu navegador (LocalStorage).

## 🌐 Publicar no GitHub Pages
1. Crie um repositório novo no GitHub (ex.: `calculadora-orcamento`).
2. Envie os arquivos `index.html`, `styles.css`, `app.js`, `LICENSE` e `README.md`.
3. Vá em **Settings › Pages** e, em **Build and deployment**, selecione **Deploy from a branch**.
4. Em **Branch**, escolha `main` e a pasta `/root` (ou `/docs` se usar pasta docs). Salve.
5. Acesse a URL que o GitHub Pages vai mostrar (pode levar alguns minutos).

## 🧱 Estrutura
```
/
├─ index.html
├─ styles.css
├─ app.js
├─ LICENSE
└─ README.md
```

## 🔒 Privacidade
Os dados ficam no `localStorage` do seu navegador, sob a chave `pbc:v1`. Ao limpar o navegador, você pode perder os dados.

## 📝 Licença
Distribuído sob **MIT License** — faça o que quiser, com atribuição.
