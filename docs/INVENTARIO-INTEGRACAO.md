# Integração de inventário

Fonte oficial: planilha Locações, Página3. Acesso privado exclusivamente no servidor/n8n, nunca no navegador. Não publicar dados pessoais, custos ou contatos da planilha.

Contrato proposto: adaptador autenticado retorna somente resort, identificador de unidade, entrada e saída ISO, capacidade adultos, capacidade crianças, status e instante de consulta. Validar datas futuras no fuso America/Sao_Paulo, status exatamente Vago, capacidade e unidade preenchidas; falhar fechado se qualquer dado obrigatório faltar ou a consulta falhar. Reconsultar antes de ofertar. Vago não é reserva.

CRM: validar canal oficial e webhook exclusivo de teste; exigir confirmação de persistência com identificador do lead antes de informar sucesso. Não enviar dados reais em preview. Manter captação desabilitada até aprovação dos testes.

Aceitação: datas vencidas/reservadas/sem capacidade excluídas; falha de inventário não anuncia vagas; falha de CRM não retorna sucesso; nenhum telefone de outro projeto; teste ponta a ponta com dados fictícios e revisão independente antes de produção.
