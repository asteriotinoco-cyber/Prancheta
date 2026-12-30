import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LIGAS, partidas, quando } from '../../../../lib/futebol';
import { resumo, golsEsperados } from '../../../../lib/modelo';
import { assinante } from '../../../../lib/supabase';
export const dynamic = 'force-dynamic';
const linha = (s) => `${s.v}V ${s.e}E ${s.d}D · ${s.gp} gols pró, ${s.gc} contra`;

export default async function Jogo({ params }) {
  const { liga, id } = await params;
  if (!Object.hasOwn(LIGAS, liga)) notFound();
  const lista = await partidas(liga);
  const p = lista.find((x) => String(x.id) === id);
  if (!p) notFound();
  const titulo = <><small>{LIGAS[liga]} · {quando(p.utcDate)}</small><h1>{p.homeTeam.shortName} x {p.awayTeam.shortName}</h1></>;
  if (!(await assinante())) return (<>{titulo}<div className="card"><p>O relatório completo é exclusivo para assinantes.</p><Link className="botao" href="/#planos">Ver planos</Link> <Link href="/entrar">Já assino</Link></div></>);
  const { times } = resumo(lista);
  const g = golsEsperados(lista, p.homeTeam.id, p.awayTeam.id);
  return (<>{titulo}
    {g && <div className="card"><h2>Gols esperados</h2><p>{p.homeTeam.shortName}: <b>{g.casa.toFixed(1)}</b> · {p.awayTeam.shortName}: <b>{g.fora.toFixed(1)}</b></p><small>Estimativa pelos gols da temporada; ignora desfalques e escalações.</small></div>}
    {[[p.homeTeam, 'casa', 'Em casa'], [p.awayTeam, 'fora', 'Fora']].map(([t, k, rotulo]) => { const s = times[t.id]; return (
      <div className="card" key={t.id}><h2>{t.shortName}</h2><p>Geral: {linha(s.total)}</p><p>{rotulo}: {linha(s[k])}</p><p>Últimos jogos: {s.forma.slice(-5).join(' ') || 'sem jogos'}</p></div>); })}
  </>);
}
