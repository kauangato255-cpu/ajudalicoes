
# docs/payment-integration.md

Este arquivo resume passos para integrar pagamentos (Stripe recomendado).

1) Criar conta Stripe e configurar produtos/plans.
2) Usar Stripe Checkout para criar sessões de pagamento (client + server).
3) No backend (Node/Express ou Firebase Cloud Functions), crie uma rota que inicie a sessão e retorne `session.id`.
4) No frontend, redirecione o usuário para `stripe.redirectToCheckout({ sessionId })`.
5) Use webhooks para confirmar pagamentos e atualizar o status do usuário no banco de dados.

Exemplo de stacks recomendados:
- Frontend: Vite React (este projeto)
- Backend: Vercel Serverless Functions / Firebase Functions / Supabase Edge Functions
- DB: Firebase Firestore / Supabase Postgres
