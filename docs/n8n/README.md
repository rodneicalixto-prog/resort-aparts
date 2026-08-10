# Workflow n8n — Captura de leads Resort Aparts Olímpia

## Entrada

A rota `/api/leads` envia um POST para a variável `N8N_LEAD_WEBHOOK_URL`.

Exemplo de payload:

```json
{
  "name": "Maria Silva",
  "phone": "11999999999",
  "period": "Solar das Águas | 13/09/2026 a 20/09/2026",
  "guests": "2 adultos e 2 crianças",
  "source": "site-resort-aparts-olimpia",
  "createdAt": "2026-08-10T15:48:00-03:00"
}
```

## Fluxo sugerido

1. **Webhook**: recebe lead.
2. **Set/Code**: normaliza nome, telefone, resort e período.
3. **Google Sheets**: registra lead no CRM.
4. **Evolution API**: notifica atendimento interno.
5. **WhatsApp para lead**: opcional, envia mensagem automática de recebimento.

## Colunas sugeridas no Google Sheets

- data_criacao
- nome
- telefone
- resort
- periodo
- quantidade_pessoas
- origem
- status
- observacoes
- responsavel

## Mensagem para atendimento interno

Novo lead Resort Aparts Olímpia:

Nome: {{nome}}  
WhatsApp: {{telefone}}  
Período: {{periodo}}  
Pessoas: {{quantidade_pessoas}}  
Origem: {{origem}}

Ação: confirmar disponibilidade, valores, regras e próximos passos.

## Status do funil

- Novo
- Em atendimento
- Aguardando resposta
- Proposta enviada
- Reserva fechada
- Perdido
