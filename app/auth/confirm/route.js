import { NextResponse } from 'next/server';
import { sessao } from '../../../lib/supabase';
export async function GET(req) {
  const u = new URL(req.url);
  const token_hash = u.searchParams.get('token_hash');
  const code = u.searchParams.get('code');
  const sb = await sessao();
  const r = token_hash ? await sb.auth.verifyOtp({ token_hash, type: 'email' }) : code ? await sb.auth.exchangeCodeForSession(code) : { error: true };
  return NextResponse.redirect(new URL(r.error ? '/entrar?m=link' : '/', u.origin));
}
