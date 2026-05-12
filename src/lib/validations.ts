export type LeadInput = { name: string; email: string; consent: boolean };
export type LeadErrors = Partial<Record<keyof LeadInput, string>>;
export const validateLead = (input: LeadInput): LeadErrors => {
  const errors: LeadErrors = {};
  if (!input.name.trim()) errors.name = 'Informe seu nome para entrarmos em contato.';
  if (!input.email.trim()) errors.email = 'Informe seu e-mail.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.email = 'Digite um e-mail válido.';
  if (!input.consent) errors.consent = 'É necessário aceitar a Política de Privacidade.';
  return errors;
};
