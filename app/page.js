import Link from 'next/link';
import { LIGAS, partidas, proximas, quando, demo } from '../lib/futebol';
import { resumo } from '../lib/modelo';
export const dynamic = 'force-dynamic';
const PLANOS = [['Mensal', process.env.NEXT_PUBLIC_CHECKOUT_MENSAL], ['Trimestral', process.env.NEXT_PUBLIC_CHECKOUT_TRIMESTRAL], ['Anual', process.env.NEXT_PUBLIC_CHECKOUT_ANUAL]];

export default async function Inicio({ searchParams }) {
  const q = (await searchParams).liga;
  const liga = Object.hasOwn(LIGAS, q) ? q : 'PL';
  const lista = await partidas(liga).catch(() => null);
  return (<>
    <h1>Entenda o jogo antes de a bola rolar</h1>
    <p>Tabela e jogos de graça. Assinantes veem o relatório completo de cada partida.</p>
    <nav>{Object.entries(LIGAS).map(([k, n]) => <Link key={k} href={`/?liga=${k}`}>{k === liga ? <b>{n}</b> : n}</Link>)}</nav>
    {demo() && <p className="card">Modo demonstração: times e resultados fictícios.</p>}
    {!lista ? <p className="card">Não foi possível carregar os jogos agora.</p> : <>
      <h2>Próximos jogos</h2>
      {proximas(lista).map((p) => <Link className="card" key={p.id} href={`/jogos/${liga}/${p.id}`}><small>{quando(p.utcDate)}</small><br />{p.homeTeam.shortName} x {p.awayTeam.shortName}</Link>)}
      {!proximas(lista).length && <p>Nenhum jogo agendado no momento.</p>}
      <h2>Classificação</h2>
      <div className="card rolagem"><table><thead><tr><th>#</th><th>Time</th><th>J</th><th>SG</th><th>Pts</th></tr></thead><tbody>
        {resumo(lista).tabela.map((t, i) => <tr key={t.id}><td>{i + 1}</td><td>{t.nome}</td><td>{t.total.j}</td><td>{t.saldo}</td><td><b>{t.pts}</b></td></tr>)}
      </tbody></table><small>Calculada pelos resultados; não aplica punições nem todos os critérios de desempate.</small></div>
    </>}
    <h2 id="planos">Planos</h2>
    <div className="planos">{PLANOS.map(([n, url]) => <div className="card" key={n}><h3>{n}</h3><p>Relatórios de todos os jogos, casa e fora, forma e gols esperados.</p>{url ? <a className="botao" href={url}>Assinar</a> : <small>Em breve</small>}</div>)}</div>
    <p><small>Dados: football-data.org</small></p>
  </>);
}
