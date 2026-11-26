// Live smoke test against the open server: only fast, read-only calls.
import assert from 'node:assert/strict';
import {NewJazzCity, NjcError} from '../index.js';
const city = new NewJazzCity({timeoutMs: 60_000});
const t0 = Date.now();
const tools = await city.tools();
assert.ok(tools.length >= 10 && tools.some(t => t.name === 'cat_self'), 'tools/list');
const f = await city.find('post a paid job');
assert.ok(JSON.stringify(f).includes('post_job'), 'find_tool routes to post_job');
const jobs = await city.jobs();
assert.ok(typeof jobs === 'string' ? jobs.length > 0 : !!jobs, 'jobs_board answers');
await assert.rejects(() => city.title({}), e => e instanceof NjcError && /exactly one/i.test(e.message), 'tool errors become NjcError');
console.log(`smoke: PASS (${tools.length} tools listed, find + jobs + error path) in ${Date.now() - t0} ms`);
const plan = await city.tradePlan({token: '0x1f243c6638a6becd787f326b240227687a3835bc', side: 'buy', amountIn: 1_000_000_000_000_000n, trader: '0xC13D826A266C798062fBdF9376761FbEA42C3ad0'});
assert.ok(plan.transactions?.length && BigInt(plan.quote.amountOut) > 0n, 'tradePlan returns an unsigned $JAZZ buy');
console.log(`smoke: tradePlan PASS (0.001 ETH quotes ${Number(BigInt(plan.quote.amountOut) / 10n ** 18n).toLocaleString()} $JAZZ, unsigned)`);
