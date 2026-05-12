'use client';
import { useState } from 'react';
import { mockLeadSubmit } from '@/lib/mockLeadService';
import { LeadInput, validateLead } from '@/lib/validations';

export function LeadCaptureForm({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<LeadInput>({ name: '', email: '', consent: false });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const eMap = validateLead(data);
    setErrors(eMap);
    if (Object.keys(eMap).length) return;
    setLoading(true);
    const res = await mockLeadSubmit(data);
    setLoading(false);
    setStatus(res.message);
    if (res.ok) setData({ name: '', email: '', consent: false });
  };
  return <form onSubmit={submit} className="card space-y-4 p-5" aria-label="Formulário de cadastro">
    {!compact && <div><label htmlFor="name">Nome</label><input id="name" className="mt-1 w-full rounded bg-black/30 p-2" value={data.name} onChange={(e)=>setData({...data,name:e.target.value})} />{errors.name && <p className="text-sm text-red-300">{errors.name}</p>}</div>}
    <div><label htmlFor="email">E-mail</label><input id="email" type="email" className="mt-1 w-full rounded bg-black/30 p-2" value={data.email} onChange={(e)=>setData({...data,email:e.target.value})} />{errors.email && <p className="text-sm text-red-300">{errors.email}</p>}</div>
    {!compact && <label className="flex gap-2 text-sm"><input type="checkbox" checked={data.consent} onChange={(e)=>setData({...data,consent:e.target.checked})} />Aceito receber e-mails sobre Caminhos da Eternidade e concordo com a Política de Privacidade.</label>}
    {errors.consent && <p className="text-sm text-red-300">{errors.consent}</p>}
    <button className="btn-primary w-full" disabled={loading}>{loading ? 'Enviando...' : compact ? 'Entrar na lista de espera' : 'Quero meus capítulos gratuitos'}</button>
    <p aria-live="polite" className="text-sm text-silver/90">{status}</p>
  </form>;
}
