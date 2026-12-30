// Cálculos a partir da lista de partidas. Sem odds e sem palpites de aposta.
const vazio = () => ({ j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 });
function soma(s, gp, gc) { s.j++; s.gp += gp; s.gc += gc; gp > gc ? s.v++ : gp < gc ? s.d++ : s.e++; }

export function resumo(partidas) {
  const times = {};
  const t = (x) => (times[x.id] ??= { id: x.id, nome: x.shortName || x.name, total: vazio(), casa: vazio(), fora: vazio(), forma: [] });
  const fim = partidas.filter((p) => p.status === 'FINISHED').sort((a, b) => a.utcDate.localeCompare(b.utcDate));
  for (const p of partidas) { t(p.homeTeam); t(p.awayTeam); }
  for (const p of fim) {
    const { home: h, away: a } = p.score.fullTime;
    const c = t(p.homeTeam), f = t(p.awayTeam);
    soma(c.total, h, a); soma(c.casa, h, a); soma(f.total, a, h); soma(f.fora, a, h);
    c.forma.push(h > a ? 'V' : h < a ? 'D' : 'E'); f.forma.push(a > h ? 'V' : a < h ? 'D' : 'E');
  }
  const tabela = Object.values(times).map((x) => ({ ...x, pts: x.total.v * 3 + x.total.e, saldo: x.total.gp - x.total.gc, forma: x.forma.slice(-5) }))
    .sort((a, b) => b.pts - a.pts || b.total.v - a.total.v || b.saldo - a.saldo || b.total.gp - a.total.gp);
  return { times, tabela, fim };
}

// Gols esperados: força de ataque x fragilidade da defesa, puxada para a média quando há poucos jogos.
export function golsEsperados(partidas, idCasa, idFora) {
  const { times, fim } = resumo(partidas);
  if (!fim.length) return null;
  const mc = fim.reduce((s, p) => s + p.score.fullTime.home, 0) / fim.length;
  const mf = fim.reduce((s, p) => s + p.score.fullTime.away, 0) / fim.length;
  const K = 5;
  const forca = (gols, jogos, media) => (media ? (gols + K * media) / ((jogos + K) * media) : 1);
  const c = times[idCasa].casa, f = times[idFora].fora;
  return {
    casa: mc * forca(c.gp, c.j, mc) * forca(f.gc, f.j, mc),
    fora: mf * forca(f.gp, f.j, mf) * forca(c.gc, c.j, mf),
  };
}
