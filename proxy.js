import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
export async function proxy(req) {
  let res = NextResponse.next({ request: req });
  const { NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_ANON_KEY: key } = process.env;
  if (!url || !key) return res;
  const sb = createServerClient(url, key, { cookies: {
    getAll: () => req.cookies.getAll(),
    setAll: (l) => { l.forEach((c) => req.cookies.set(c.name, c.value)); res = NextResponse.next({ request: req }); l.forEach((c) => res.cookies.set(c.name, c.value, c.options)); },
  } });
  await sb.auth.getUser();
  return res;
}
export const config = { matcher: ['/jogos/:path*', '/entrar'] };
