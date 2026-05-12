import { LeadInput } from './validations';

export const mockLeadSubmit = async (payload: LeadInput): Promise<{ ok: boolean; message: string }> => {
  await new Promise((r) => setTimeout(r, 1100));
  // Integração futura: enviar para Resend/Brevo/Mailchimp/ConvertKit e persistir em banco/CRM.
  // Integração futura: disparar eventos de analytics/pixel de conversão/newsletter/comunidade.
  if (!payload.email.includes('@')) return { ok: false, message: 'Não foi possível enviar. Tente novamente.' };
  return { ok: true, message: 'Cadastro confirmado! Verifique seu e-mail para receber os capítulos.' };
};
