# efood – Projeto 6 (partes 1 a 4)

Projeto da EBAC feito com React, TypeScript, Styled Components e React Router, seguindo o layout do Figma.

Páginas:

- `/` – Home com a lista de restaurantes
- `/perfil/:id` – Perfil do restaurante com o cardápio e a modal do produto
- Carrinho lateral (Redux Toolkit): adicionar e remover produtos, com o valor total somado
- Checkout: entrega e pagamento (Formik + Yup), POST para https://api-ebac.vercel.app/api/efood/checkout com RTK Query e tela de confirmação com o número do pedido retornado pela API

Os dados vêm da API https://api-ebac.vercel.app/api/efood/restaurantes (requisição AJAX com `fetch`).

## Como rodar

```bash
npm install
npm run dev
```
