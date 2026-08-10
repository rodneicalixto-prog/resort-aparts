# PRD — Resort Aparts Olímpia

## 1. Visão geral

Criar uma landing page comercial para apresentação e captação de interessados em locação de apartamentos em Olímpia-SP.

O site deve posicionar a oferta como uma solução prática para famílias que desejam viajar para Olímpia com conforto, lazer de resort e atendimento direto via WhatsApp.

## 2. Nome do projeto

**Resort Aparts Olímpia**

## 3. Oferta principal

Locação de apartamentos de **1 quarto**, com capacidade de referência para **até 5 pessoas**, em períodos específicos nos resorts:

- Solar das Águas
- Wyndham Olímpia
- Hot Beach Suítes

## 4. Contato comercial

WhatsApp: **(11) 96712-8359**  
Link técnico: `https://wa.me/5511967128359`

## 5. Datas disponíveis

| Resort | Entrada | Saída |
|---|---:|---:|
| Solar das Águas | 13/09/2026 | 20/09/2026 |
| Wyndham Olímpia | 25/10/2026 | 01/11/2026 |
| Solar das Águas | 15/11/2026 | 22/11/2026 |
| Hot Beach Suítes | 24/12/2026 | 31/12/2026 |
| Solar das Águas | 21/03/2027 | 28/03/2027 |
| Solar das Águas | 16/05/2027 | 23/05/2027 |
| Solar das Águas | 20/06/2027 | 27/06/2027 |
| Wyndham Olímpia | 29/08/2027 | 05/09/2027 |
| Hot Beach Suítes | 16/09/2027 | 23/09/2027 |
| Hot Beach Suítes | 07/10/2027 | 14/10/2027 |
| Solar das Águas | 07/11/2027 | 14/11/2027 |
| Wyndham Olímpia | 21/11/2027 | 28/11/2027 |

## 6. Estrutura da landing page

1. Hero com promessa principal.
2. Card com próximas datas.
3. Grade com todos os períodos disponíveis.
4. Bloco dos resorts.
5. Bloco de confiança e atendimento direto.
6. Formulário de captação de leads.
7. FAQ.
8. CTA final para WhatsApp.

## 7. Campos do formulário

- Nome
- WhatsApp
- Período de interesse
- Quantidade de pessoas
- Origem do lead
- Data/hora de envio

## 8. Workflow n8n sugerido

1. Webhook recebe lead vindo da rota `/api/leads`.
2. Set/Code normaliza os dados.
3. Google Sheets registra o lead.
4. Evolution API ou WhatsApp Business Cloud notifica atendimento.
5. Opcional: enviar resposta automática ao lead.

## 9. Regras de segurança comercial

- Não prometer valores sem confirmação.
- Não prometer disponibilidade final antes da validação.
- Não prometer ingresso incluso sem confirmação.
- Para Wyndham, manter regra conservadora: ingresso do Thermas não deve ser prometido como incluso.
- Confirmar quantidade de pessoas, idade das crianças, período, resort, dados do responsável e forma de pagamento.

## 10. Variáveis de ambiente

```bash
N8N_LEAD_WEBHOOK_URL=https://SEU-N8N/webhook/lead-olimpia-resorts
NEXT_PUBLIC_WHATSAPP_PHONE=5511967128359
NEXT_PUBLIC_WHATSAPP_DISPLAY=(11) 96712-8359
```

## 11. Deploy

Deploy recomendado via Vercel importando o repositório GitHub `rodneicalixto-prog/resort-aparts`.

## 12. Próximas melhorias

- Galeria de imagens reais dos resorts.
- Página individual por resort.
- Painel interno de disponibilidade.
- Integração com Google Sheets para esconder períodos indisponíveis.
- UTM tracking para campanhas pagas.
- Eventos de conversão para Meta Ads e Google Ads.
