import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

// A integração Supabase da Vercel cria a chave com prefixo; aceita os dois nomes.
const chaveServico = () => process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY_SUPABASE_SERVICE_ROLE_KEY;
export const configurado = () => !!(process.env.NEXT_PUBLIC_SUPABASE_URL && chaveServico());
export async function sessao() {
  const jar = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: { getAll: () => jar.getAll(), setAll: (l) => { try { l.forEach((c) => jar.set(c.name, c.value, c.options)); } catch {} } },
  });
}
export const admin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, chaveServico(), { auth: { persistSession: false } });

export async function assinante() {
  if (!configurado()) return false;
  const { data } = await (await sessao()).auth.getUser();
  const email = data.user?.email?.toLowerCase();
  if (!email) return false;
  const { data: linha } = await admin().from('assinantes').select('ativo_ate').eq('email', email).maybeSingle();
  return !!linha && new Date(linha.ativo_ate) > new Date();
}
