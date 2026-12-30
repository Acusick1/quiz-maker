import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const cli = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const strip = (text) => text.replaceAll(' *', '');

test('the question sheet and the quizmaster copy match for the same --shuffle', () => {
  const sheet = cli('--count', '10', '--shuffle', '42');
  const copy = cli('--count', '10', '--shuffle', '42', '--answers');
  assert.equal(sheet.status, 0, sheet.stderr);
  assert.equal(strip(copy.stdout), sheet.stdout);
});

test('--shuffle changes the order, and leaving it out means 1', () => {
  assert.equal(cli('--count', '10').stdout, cli('--count', '10', '--shuffle', '1').stdout);
  assert.notEqual(cli('--count', '10', '--shuffle', '1').stdout, cli('--count', '10', '--shuffle', '2').stdout);
});

for (const bad of ['abc', '1.5', '', '-3']) {
  test(`--shuffle ${JSON.stringify(bad)} is refused`, () => {
    const result = cli(`--shuffle=${bad}`);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Shuffle must be a whole number/);
  });
}
