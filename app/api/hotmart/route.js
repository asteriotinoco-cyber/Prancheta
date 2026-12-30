import { timingSafeEqual } from 'node:crypto';
import { admin } from '../../../lib/supabase';
import { decidir } from '../../../lib/hotmart';

const igual = (a, b) => !!a && !!b && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function POST(req) {
  if (!igual(req.headers.get('x-hotmart-hottok'), process.env.HOTMART_HOTTOK)) return new Response('não autorizado', { status: 401 });
  const corpo = await req.json().catch(() => null);
  if (!corpo) return new Response('corpo inválido', { status: 400 });
  if (String(corpo.data?.product?.id) !== process.env.HOTMART_PRODUCT_ID) return new Response('outro produto');
  const email = (corpo.data?.subscription?.subscriber?.email ?? corpo.data?.buyer?.email)?.toLowerCase();
  if (!email) return new Response('ignorado');
  const db = admin();
  const { data: atual, error } = await db.from('assinantes').select('*').eq('email', email).maybeSingle();
  if (error) return new Response('erro no banco', { status: 500 });
  const novo = decidir(corpo, atual);
  if (novo) {
    const r = await db.from('assinantes').upsert(novo);
    if (r.error) return new Response('erro no banco', { status: 500 });
  }
  return new Response('ok');
}
