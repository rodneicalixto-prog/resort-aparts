import { LeadForm } from '@/components/LeadForm';
import { faq, periods, resorts, whatsappDisplay, whatsappUrl } from '@/lib/data';

const heroMessage = 'Olá! Quero consultar as datas disponíveis em Olímpia para apartamento de 1 quarto para até 5 pessoas.';

export default function Home() {
  return (
    <main>
      <section className="hero-bg px-5 py-8 text-white md:px-10 md:py-14">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="rounded-full bg-white/15 px-4 py-2 text-sm font-black tracking-wide ring-1 ring-white/20">Resort Aparts Olímpia</div>
          <a href={whatsappUrl(heroMessage)} className="hidden rounded-full bg-white px-5 py-3 text-sm font-black text-resort-navy shadow-lg md:inline-flex" target="_blank" rel="noreferrer">
            WhatsApp {whatsappDisplay}
          </a>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-10 py-14 md:grid-cols-[1.08fr_0.92fr] md:py-20">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-bold ring-1 ring-white/20">
              Apartamentos de 1 quarto • até 5 pessoas
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.02] tracking-tight md:text-6xl">
              Garanta sua temporada em Olímpia com conforto de resort e atendimento direto no WhatsApp.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86">
              Datas disponíveis em Solar das Águas, Wyndham Olímpia e Hot Beach Suítes para famílias que querem viajar com tranquilidade, lazer e uma reserva bem orientada.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#consulta" className="rounded-2xl bg-resort-gold px-7 py-4 text-center font-black text-resort-navy shadow-lg transition hover:-translate-y-0.5">
                Consultar uma data
              </a>
              <a href={whatsappUrl(heroMessage)} className="rounded-2xl bg-white/15 px-7 py-4 text-center font-black text-white ring-1 ring-white/25 transition hover:bg-white/20" target="_blank" rel="noreferrer">
                Chamar no WhatsApp
              </a>
            </div>
          </div>

          <div className="card-glass rounded-[2rem] p-5 text-resort-navy shadow-soft">
            <div className="rounded-[1.5rem] bg-resort-sand p-6">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-resort-coral">Próximas datas</p>
              <div className="mt-5 grid gap-3">
                {periods.slice(0, 5).map((period) => (
                  <div key={`${period.resort}-${period.start}`} className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-black">{period.resort}</p>
                        <p className="text-sm text-slate-600">{period.start} a {period.end}</p>
                      </div>
                      <span className="rounded-full bg-resort-aqua/15 px-3 py-1 text-xs font-black text-emerald-700">{period.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold text-slate-600">*Valores, disponibilidade final e condições devem ser confirmados no atendimento.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10" id="datas">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-resort-blue">Períodos disponíveis</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-resort-navy md:text-5xl">Escolha a melhor semana para sua família.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">A página foi criada para gerar leads qualificados: o visitante escolhe uma data, informa WhatsApp e entra no fluxo de atendimento.</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {periods.map((period) => (
              <article key={`${period.resort}-${period.start}`} className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-soft">
                <span className="rounded-full bg-resort-blue/10 px-3 py-1 text-xs font-black text-resort-blue">{period.tag}</span>
                <h3 className="mt-4 text-xl font-black text-resort-navy">{period.resort}</h3>
                <p className="mt-2 text-slate-600">Entrada: <strong>{period.start}</strong></p>
                <p className="text-slate-600">Saída: <strong>{period.end}</strong></p>
                <a href={whatsappUrl(`Olá! Tenho interesse na locação em ${period.resort}, de ${period.start} a ${period.end}. É apartamento de 1 quarto para até 5 pessoas?`)} className="mt-5 inline-flex rounded-2xl bg-resort-navy px-5 py-3 text-sm font-black text-white" target="_blank" rel="noreferrer">
                  Consultar esta data
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:px-10" id="resorts">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-resort-blue">Resorts</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-resort-navy md:text-5xl">Hospedagem com estrutura para aproveitar Olímpia sem complicação.</h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {resorts.map((resort) => (
              <article key={resort.name} className="rounded-[2rem] bg-slate-50 p-6 ring-1 ring-slate-200">
                <h3 className="text-2xl font-black text-resort-navy">{resort.name}</h3>
                <p className="mt-2 leading-7 text-slate-600">{resort.subtitle}</p>
                <ul className="mt-6 grid gap-3">
                  {resort.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm font-semibold text-slate-700">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-resort-aqua" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-resort-navy p-8 text-white shadow-soft">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-resort-gold">Por que reservar com atendimento direto?</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">Você não fica tentando descobrir tudo sozinho.</h2>
            <p className="mt-4 leading-8 text-white/80">A ideia é simples: você escolhe o período, informa quantas pessoas vão viajar e recebe orientação clara sobre disponibilidade, valores, regras e próximos passos.</p>
            <div className="mt-6 grid gap-3 text-sm font-semibold text-white/85">
              <p>✓ Atendimento pelo WhatsApp</p>
              <p>✓ Datas organizadas por resort</p>
              <p>✓ Apartamento de 1 quarto para até 5 pessoas</p>
              <p>✓ Confirmação antes de qualquer fechamento</p>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="bg-resort-sand px-5 py-16 md:px-10" id="faq">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-resort-coral">Dúvidas frequentes</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-resort-navy md:text-5xl">Perguntas que ajudam na decisão.</h2>
          <div className="mt-10 grid gap-4">
            {faq.map((item) => (
              <details key={item.question} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-orange-100">
                <summary className="cursor-pointer text-lg font-black text-resort-navy">{item.question}</summary>
                <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-resort-navy px-5 py-10 text-white md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-black">Resort Aparts Olímpia</p>
            <p className="mt-1 text-sm text-white/70">Locação de apartamentos em Olímpia-SP • Atendimento: {whatsappDisplay}</p>
          </div>
          <a href={whatsappUrl(heroMessage)} className="rounded-2xl bg-resort-gold px-6 py-3 text-center font-black text-resort-navy" target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </footer>
    </main>
  );
}
