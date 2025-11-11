
# AjudaLições - Protótipo (Azul + Cinza + Amarelo)

Este repositório contém um protótipo minimalista em React (Vite) do app **AjudaLições** — um serviço que ajuda jovens com lições, fornecendo respostas diretas e explicações passo-a-passo. O design escolhido: **Azul + Cinza + Amarelo**.

## O que está incluído
- Frontend React (Vite)
- Layout responsivo e paleta de cores definida
- Simulação de área Premium e export
- README com instruções de deploy
- Plano de marketing básico (arquivo separado)

## Requisitos
- Node.js (>=18) recomendado
- npm ou yarn

## Rodando localmente
1. Instale dependências:
```bash
cd ajudalicoes_v1
npm install
```

2. Inicie em modo desenvolvimento:
```bash
npm run dev
```

3. Abra o endereço retornado pelo Vite (ex: http://localhost:5173).

## Deploy (Vercel)
1. Crie um repositório no GitHub e faça push do conteúdo.
2. Em https://vercel.com, clique em "Importar projeto" e conecte ao repositório.
3. Use as configurações padrão (build: `npm run build`, output: `dist`).

## Integração com pagamento / auth
- Para autenticação, recomendo Firebase Auth ou Supabase Auth.
- Para pagamentos, use Stripe (global) ou Mercado Pago (Brasil). Ver documentação em `docs/payment-integration.md` para passos e exemplos.

---
Este é um protótipo entregue pelo ChatGPT para você personalizar e transformar em um produto. Boa sorte — se quiser, gero o repositório GitHub e crio o README com instruções de Stripe + exemplos de backend.
