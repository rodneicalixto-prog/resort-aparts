export const whatsappDisplay = '';
export const whatsappPhone = '';
export const periods: {resort:string;start:string;end:string;tag:string}[] = [];

export const resorts = [
  {
    name: 'Solar das Águas',
    subtitle: 'Resort familiar próximo ao Thermas dos Laranjais.',
    highlights: ['Configuração e capacidade sob consulta', 'Estrutura de lazer para família', 'Ótima opção para férias e feriados']
  },
  {
    name: 'Wyndham Olímpia',
    subtitle: 'Conforto de resort anexo ao Thermas dos Laranjais.',
    highlights: ['Configuração e capacidade sob consulta', 'Piscinas e lazer no hotel', 'Ingressos do parque devem ser confirmados à parte']
  },
  {
    name: 'Hot Beach Suítes',
    subtitle: 'Hospedagem com perfil familiar e acesso ao complexo Hot Beach.',
    highlights: ['Configuração e capacidade sob consulta', 'Ambiente ideal para famílias', 'Condições do parque devem ser confirmadas no atendimento']
  }
];

export const faq = [
  {
    question: 'O apartamento é de quantos quartos?',
    answer: 'A configuração e a capacidade são confirmadas individualmente para cada unidade e período.'
  },
  {
    question: 'Posso reservar direto pelo WhatsApp?',
    answer: 'O canal de atendimento será disponibilizado após validação.'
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
  return '#consulta';
}
