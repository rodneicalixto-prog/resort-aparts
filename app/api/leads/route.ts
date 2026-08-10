import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();

    const requiredFields = ['name', 'phone', 'period'];
    const missing = requiredFields.filter((field) => !payload?.[field]);

    if (missing.length > 0) {
      return NextResponse.json({ ok: false, error: `Campos obrigatórios ausentes: ${missing.join(', ')}` }, { status: 400 });
    }

    const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL;

    if (!webhookUrl) {
      console.warn('N8N_LEAD_WEBHOOK_URL não configurada. Lead recebido apenas localmente:', payload);
      return NextResponse.json({ ok: true, mode: 'local-only' });
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json({ ok: false, error: 'Webhook n8n retornou erro', details: text }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: 'Erro interno ao processar lead' }, { status: 500 });
  }
}
