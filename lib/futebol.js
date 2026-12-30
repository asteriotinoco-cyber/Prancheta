export const LIGAS = { PL: 'Premier League', BSA: 'Brasileirão Série A' };
const time = (id, n) => ({ id, shortName: n });
const jogo = (id, dia, c, f, h, a) => ({ id, utcDate: `2026-01-${dia}T19:00:00Z`, status: h == null ? 'TIMED' : 'FINISHED', homeTeam: c, awayTeam: f, score: { fullTime: { home: h ?? null, away: a ?? null } } });
const [A, B, C, D] = [time(1, 'Exemplo Azul'), time(2, 'Exemplo Verde'), time(3, 'Exemplo Rubro'), time(4, 'Exemplo Ouro')];
const EXEMPLO = [jogo(1, '05', A, B, 2, 1), jogo(2, '05', C, D, 0, 0), jogo(3, '12', B, C, 3, 1), jogo(4, '12', D, A, 1, 2), jogo(5, '19', A, C), jogo(6, '19', B, D)];

export const demo = () => !process.env.FOOTBALL_DATA_TOKEN;

export async function partidas(liga) {
  if (demo()) return EXEMPLO;
  const r = await fetch(`https://api.football-data.org/v4/competitions/${liga}/matches`, {
    headers: { 'X-Auth-Token': process.env.FOOTBALL_DATA_TOKEN },
    next: { revalidate: 900 },
  });
  if (!r.ok) throw new Error(`football-data respondeu ${r.status}`);
  return (await r.json()).matches;
}
export const proximas = (lista) => lista.filter((p) => ['SCHEDULED', 'TIMED'].includes(p.status)).sort((a, b) => a.utcDate.localeCompare(b.utcDate)).slice(0, 10);
export const quando = (d) => new Date(d).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
