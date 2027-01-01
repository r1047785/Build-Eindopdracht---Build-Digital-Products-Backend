import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';

// app.js leest CLIENT_ORIGIN bij het laden, dus eerst instellen en dan pas importeren.
process.env.CLIENT_ORIGIN = 'http://localhost:5173, https://voorbeeld.be/';
const { default: app, errorHandler } = await import('../src/app.js');

let server;
let baseUrl;

function listen(expressApp) {
  return new Promise((resolve) => {
    const instance = expressApp.listen(0, () => resolve(instance));
  });
}

function postJson(body) {
  return fetch(`${baseUrl}/api/v1/onbekend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
}

before(async () => {
  server = await listen(app);
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('/health geeft 503 zonder databank', async () => {
  const res = await fetch(`${baseUrl}/api/v1/health`);
  const body = await res.json();
  assert.equal(res.status, 503);
  assert.equal(body.status, 'error');
  assert.equal(body.data.database, 'disconnected');
});

test('een onbekend adres geeft 404', async () => {
  const res = await fetch(`${baseUrl}/bestaat-niet`);
  assert.equal(res.status, 404);
  assert.equal((await res.json()).status, 'fail');
});

test('CORS laat alleen de adressen uit CLIENT_ORIGIN toe', async () => {
  const allowedFor = async (origin) => {
    const res = await fetch(`${baseUrl}/api/v1/health`, { headers: { Origin: origin } });
    return res.headers.get('access-control-allow-origin');
  };
  assert.equal(await allowedFor('http://localhost:5173'), 'http://localhost:5173');
  assert.equal(await allowedFor('https://voorbeeld.be'), 'https://voorbeeld.be');
  assert.equal(await allowedFor('https://vreemd.be'), null);
});

test('ongeldige JSON geeft 400', async () => {
  const res = await postJson('{fout');
  assert.equal(res.status, 400);
  assert.equal((await res.json()).status, 'fail');
});

test('JSON tot 1 MB mag, daarboven volgt 413', async () => {
  const small = await postJson(JSON.stringify({ photo: 'a'.repeat(1000 * 1000) }));
  assert.equal(small.status, 404); // de JSON is aanvaard, alleen het adres bestaat niet
  const large = await postJson(JSON.stringify({ photo: 'a'.repeat(1100 * 1000) }));
  assert.equal(large.status, 413);
  assert.equal((await large.json()).status, 'fail');
});

test('een serverfout geeft 500 zonder technische details', async (t) => {
  t.mock.method(console, 'error', () => {});
  const brokenApp = express();
  brokenApp.get('/', () => {
    throw new Error('geheim detail');
  });
  brokenApp.use(errorHandler);
  const brokenServer = await listen(brokenApp);
  t.after(() => brokenServer.close());

  const res = await fetch(`http://localhost:${brokenServer.address().port}/`);
  const text = await res.text();
  assert.equal(res.status, 500);
  assert.equal(JSON.parse(text).status, 'error');
  assert.ok(!text.includes('geheim detail'));
});
