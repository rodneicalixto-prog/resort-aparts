# Setup GitHub + Vercel

## Repositório

- GitHub: `rodneicalixto-prog/resort-aparts`
- Branch principal: `main`
- Framework: Next.js

## Passo a passo na Vercel

1. Acesse a Vercel.
2. Clique em **Add New Project**.
3. Importe o repositório `rodneicalixto-prog/resort-aparts`.
4. Framework Preset: **Next.js**.
5. Configure as variáveis de ambiente:

```bash
N8N_LEAD_WEBHOOK_URL=https://SEU-N8N/webhook/lead-olimpia-resorts
NEXT_PUBLIC_WHATSAPP_PHONE=5511967128359
NEXT_PUBLIC_WHATSAPP_DISPLAY=(11) 96712-8359
```

6. Faça o deploy.

## Depois do deploy

- Testar abertura no celular.
- Enviar formulário teste.
- Verificar se o n8n recebeu o payload.
- Conferir se o lead foi salvo na planilha.
- Validar mensagem para WhatsApp.

## Observações

Enquanto `N8N_LEAD_WEBHOOK_URL` não estiver configurada, a API `/api/leads` responde em modo `local-only`, sem quebrar o envio do formulário.
