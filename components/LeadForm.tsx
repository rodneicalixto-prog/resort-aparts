'use client';

import { FormEvent, useState } from 'react';
import { periods, whatsappDisplay, whatsappUrl } from '@/lib/data';

const defaultMessage = 'Olá! Vim pelo site e quero consultar uma locação em Olímpia para apartamento de 1 quarto.';

export function LeadForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          source: 'site-resort-aparts-olimpia',
          createdAt: new Date().toISOString()
        })
      });

      if (!response.ok) throw new Error('Falha ao enviar lead');
      setStatus('success');
      form.reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  }

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200" id="consulta">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-resort-blue">Consulta rápida</p>
      <h2 className="text-2xl font-black text-resort-navy">Receba disponibilidade e condições no WhatsApp</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Preencha os dados abaixo para consultar período, resort, capacidade e próximos passos da locação.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Nome
          <input required name="name" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-resort-blue" placeholder="Seu nome" />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          WhatsApp
          <input required name="phone" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-resort-blue" placeholder="(00) 00000-0000" />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Período de interesse
          <select required name="period" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-resort-blue">
            <option value="">Selecione uma data</option>
            {periods.map((period) => (
              <option key={`${period.resort}-${period.start}`} value={`${period.resort} | ${period.start} a ${period.end}`}>
                {period.resort} — {period.start} a {period.end}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Quantas pessoas?
          <input name="guests" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-resort-blue" placeholder="Ex.: 2 adultos e 2 crianças" />
        </label>

        <button type="submit" disabled={status === 'loading'} className="rounded-2xl bg-resort-coral px-6 py-4 font-black text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-500 disabled:opacity-60">
          {status === 'loading' ? 'Enviando...' : 'Consultar disponibilidade'}
        </button>
      </form>

      {status === 'success' && <p className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">Recebemos seu interesse. O atendimento deve retornar pelo WhatsApp.</p>}
      {status === 'error' && <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-700">Não consegui enviar agora. Chame direto no WhatsApp abaixo.</p>}

      <a href={whatsappUrl(defaultMessage)} className="mt-4 block text-center text-sm font-bold text-resort-blue" target="_blank" rel="noreferrer">
        Ou chamar direto no WhatsApp {whatsappDisplay}
      </a>
    </div>
  );
}
