const LIBERA = ['PURCHASE_APPROVED', 'PURCHASE_COMPLETE'];
const REVOGA = ['PURCHASE_REFUNDED', 'PURCHASE_CHARGEBACK'];

// Devolve o que gravar, ou null para ignorar o evento.
export function decidir(corpo, atual, agora = Date.now()) {
  const d = corpo.data ?? {};
  const email = (d.subscription?.subscriber?.email ?? d.buyer?.email)?.toLowerCase();
  const tx = d.purchase?.transaction;
  if (!email || !tx) return null;
  const revogadas = atual?.revogadas ?? [];
  if (REVOGA.includes(corpo.event))
    return { email, ativo_ate: new Date(agora).toISOString(), revogadas: [...new Set([...revogadas, tx])] };
  if (!LIBERA.includes(corpo.event) || revogadas.includes(tx)) return null;
  // Sem data da próxima cobrança, libera 31 dias a partir da aprovação.
  const base = d.purchase.approved_date ?? corpo.creation_date ?? agora;
  const fim = Math.max(d.purchase.date_next_charge ?? base + 31 * 864e5, Date.parse(atual?.ativo_ate) || 0);
  return { email, ativo_ate: new Date(fim).toISOString(), revogadas };
}
