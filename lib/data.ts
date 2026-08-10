export const whatsappDisplay = process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '(11) 96712-8359';
export const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '5511967128359';

export const periods = [
  { resort: 'Solar das Águas', start: '13/09/2026', end: '20/09/2026', tag: 'Setembro 2026' },
  { resort: 'Wyndham Olímpia', start: '25/10/2026', end: '01/11/2026', tag: 'Outubro 2026' },
  { resort: 'Solar das Águas', start: '15/11/2026', end: '22/11/2026', tag: 'Novembro 2026' },
  { resort: 'Hot Beach Suítes', start: '24/12/2026', end: '31/12/2026', tag: 'Natal 2026' },
  { resort: 'Solar das Águas', start: '21/03/2027', end: '28/03/2027', tag: 'Março 2027' },
  { resort: 'Solar das Águas', start: '16/05/2027', end: '23/05/2027', tag: 'Maio 2027' },
  { resort: 'Solar das Águas', start: '20/06/2027', end: '27/06/2027', tag: 'Junho 2027' },
  { resort: 'Wyndham Olímpia', start: '29/08/2027', end: '05/09/2027', tag: 'Agosto 2027' },
  { resort: 'Hot Beach Suítes', start: '16/09/2027', end: '23/09/2027', tag: 'Setembro 2027' },
  { resort: 'Hot Beach Suítes', start: '07/10/2027', end: '14/10/2027', tag: 'Outubro 2027' },
  { resort: 'Solar das Águas', start: '07/11/2027', end: '14/11/2027', tag: 'Novembro 2027' },
  { resort: 'Wyndham Olímpia', start: '21/11/2027', end: '28/11/2027', tag: 'Novembro 2027' }
];

export const resorts = [
  {
    name: 'Solar das Águas',
    subtitle: 'Resort familiar próximo ao Thermas dos Laranjais.',
    highlights: ['Apartamento de 1 quarto', 'Capacidade de referência: até 5 pessoas', 'Estrutura de lazer para família', 'Ótima opção para férias e feriados']
  },
  {
    name: 'Wyndham Olímpia',
    subtitle: 'Conforto de resort anexo ao Thermas dos Laranjais.',
    highlights: ['Apartamento de 1 quarto', 'Capacidade de referência: até 5 pessoas', 'Piscinas e lazer no hotel', 'Ingressos do parque devem ser confirmados à parte']
  },
  {
    name: 'Hot Beach Suítes',
    subtitle: 'Hospedagem com perfil familiar e acesso ao complexo Hot Beach.',
    highlights: ['Apartamento de 1 quarto', 'Capacidade de referência: até 5 pessoas', 'Ambiente ideal para famílias', 'Condições do parque devem ser confirmadas no atendimento']
  }
];

export const faq = [
  {
    question: 'O apartamento é de quantos quartos?',
    answer: 'A operação comercial deste site trabalha com apartamentos de 1 quarto, com capacidade de referência para até 5 pessoas, conforme o empreendimento e o período escolhido.'
  },
  {
    question: 'Posso reservar direto pelo WhatsApp?',
    answer: 'Sim. O site encaminha o interessado para o WhatsApp comercial, onde disponibilidade, valores, forma de pagamento e regras finais são confirmados.'
  },
  {
    question: 'Os ingressos dos parques estão inclusos?',
    answer: 'Depende do empreendimento e da condição contratada. O atendimento deve confirmar essa informação antes de qualquer fechamento. Para o Wyndham, a regra de segurança é não prometer ingresso incluso.'
  },
  {
    question: 'A locação é indicada para família?',
    answer: 'Sim. A comunicação foi pensada principalmente para famílias que querem viajar para Olímpia com conforto, lazer e praticidade.'
  },
  {
    question: 'Como funciona a confirmação da reserva?',
    answer: 'O atendimento confirma período desejado, quantidade de pessoas, dados do responsável, valores e regras. Depois orienta o próximo passo de pagamento e formalização.'
  }
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
}
