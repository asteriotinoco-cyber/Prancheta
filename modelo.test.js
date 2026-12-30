import { test } from 'node:test';
import assert from 'node:assert';
import { resumo, golsEsperados } from './lib/modelo.js';
import { decidir } from './lib/hotmart.js';
import { partidas } from './lib/futebol.js';

test('tabela e gols esperados', async () => {
  const l = await partidas('PL');
  assert.equal(resumo(l).tabela[0].pts, 6);
  const g = golsEsperados(l, 1, 3);
  assert.ok(g.casa > 0 && g.fora > 0);
});
test('hotmart libera, revoga e não reativa compra estornada', () => {
  const c = (event) => ({ event, data: { buyer: { email: 'A@x.com' }, purchase: { transaction: 'T1' } } });
  const a = decidir(c('PURCHASE_APPROVED'), null, 0);
  assert.equal(a.email, 'a@x.com');
  const r = decidir(c('PURCHASE_REFUNDED'), a, 1000);
  assert.equal(Date.parse(r.ativo_ate), 1000);
  assert.equal(decidir(c('PURCHASE_APPROVED'), r, 2000), null);
});
