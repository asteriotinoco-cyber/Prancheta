import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { sessao, configurado } from '../../lib/supabase';
export const dynamic = 'force-dynamic';

async function enviar(form) {
  'use server';
  if (!configurado()) redirect('/entrar?m=config');
  const h = await headers();
  const { error } = await (await sessao()).auth.signInWithOtp({ email: String(form.get('email')), options: { emailRedirectTo: `${h.get('origin')}/auth/confirm` } });
  redirect(`/entrar?m=${error ? 'erro' : 'ok'}`);
}
const MSG = { ok: 'Enviamos um link de acesso para o seu e-mail.', erro: 'Não foi possível enviar. Tente em alguns minutos.', config: 'Login ainda não configurado.', link: 'Link inválido ou vencido.' };

export default async function Entrar({ searchParams }) {
  const { m } = await searchParams;
  return (<><h1>Entrar</h1><p>Use o mesmo e-mail da compra na Hotmart.</p>
    <form action={enviar}><input type="email" name="email" required placeholder="seu@email.com" /><button className="botao">Receber link</button></form>
    {MSG[m] && <p className="card">{MSG[m]}</p>}</>);
}
