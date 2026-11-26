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
