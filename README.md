# Resort Aparts Olímpia

Site comercial para locação de apartamentos em resorts de Olímpia-SP.

## Objetivo

Gerar leads qualificados para locação de apartamentos de **1 quarto** com capacidade de referência para **até 5 pessoas**, com atendimento via WhatsApp **(11) 96712-8359**.

## Resorts trabalhados

- Solar das Águas
- Wyndham Olímpia
- Hot Beach Suítes

## Stack sugerida

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel
- n8n para automação de leads
- Google Sheets como CRM inicial
- WhatsApp via Evolution API ou WhatsApp Business Cloud

## Rodando localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Variáveis de ambiente

```bash
N8N_LEAD_WEBHOOK_URL=https://SEU-N8N/webhook/lead-olimpia-resorts
NEXT_PUBLIC_WHATSAPP_PHONE=5511967128359
NEXT_PUBLIC_WHATSAPP_DISPLAY=(11) 96712-8359
```

## Deploy na Vercel

1. Crie um repositório no GitHub chamado `resort-aparts`.
2. Envie estes arquivos para o repositório.
3. Na Vercel, importe o repositório GitHub.
4. Configure as variáveis de ambiente.
5. Faça o deploy.

## Workflow comercial

1. Visitante acessa a landing page.
2. Escolhe período disponível.
3. Preenche nome, WhatsApp, período e quantidade de pessoas.
4. API `/api/leads` envia os dados para o n8n.
5. n8n grava o lead no Google Sheets.
6. n8n envia notificação para atendimento/WhatsApp.
7. Atendente confirma disponibilidade, valor, regras e reserva.

## Regras de segurança do atendimento

- Não prometer valores sem confirmação.
- Não prometer ingresso incluso sem confirmação.
- Para Wyndham, manter regra conservadora: ingresso do Thermas não deve ser prometido como incluso.
- Confirmar sempre quantidade de pessoas, período, resort e responsável pela reserva.
- Validar condições comerciais antes de qualquer fechamento.

## Estrutura do projeto

```text
app/
  api/leads/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  LeadForm.tsx
lib/
  data.ts
docs/
  PRD.md
  n8n/
knowledge_base/
  hot_beach_suites.md
  solar_das_aguas.md
  wyndham_olimpia.md
```
