import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from './greet.ts';

test('greets the supplied name', () => {
  assert.equal(greet('developer'), 'Hello, developer!');
});
