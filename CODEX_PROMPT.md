# Prompt para Codex — Resort Aparts Olímpia

Você está trabalhando no repositório `rodneicalixto-prog/resort-aparts`.

## Objetivo

Evoluir uma landing page Next.js para locação de apartamentos em Olímpia-SP, com foco em captação de leads via WhatsApp e webhook n8n.

## Contexto comercial

- Produto: locação de apartamentos em resorts de Olímpia-SP.
- Apartamentos: 1 quarto, capacidade de referência para até 5 pessoas.
- Resorts: Solar das Águas, Wyndham Olímpia e Hot Beach Suítes.
- Contato: (11) 96712-8359.
- Canal principal: WhatsApp.

## Regras obrigatórias

- Não prometer valores fixos.
- Não prometer ingresso incluso sem confirmação.
- Para Wyndham, não afirmar que ingresso do Thermas está incluso.
- Preservar CTA para WhatsApp.
- Preservar formulário enviando para `/api/leads`.
- Preservar integração via `N8N_LEAD_WEBHOOK_URL`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel
- n8n

## Melhorias desejadas

1. Melhorar responsividade mobile.
2. Adicionar galeria visual.
3. Criar cards individuais por resort.
4. Criar tracking de eventos.
5. Preparar SEO local para Olímpia-SP.
6. Criar página de obrigado após envio.
7. Integrar Google Sheets via n8n.

## Critérios de aceite

- `npm run build` deve passar.
- O formulário deve continuar enviando dados para `/api/leads`.
- Os CTAs do WhatsApp devem abrir com mensagem pré-preenchida.
- Nenhuma informação comercial sensível deve ser inventada.
