import assert from 'node:assert/strict'
import test from 'node:test'
import { settings, priceKeys } from '../src/runtime/settings.ts'

test('defaults and deploy overrides', () => {
  assert.deepEqual(settings({}), { host: 'admin.plandalf.dev', mode: 'live', loadOnEveryPage: false })
  assert.deepEqual(settings({ host: 'Studio.plandalf.dev', mode: 'test', loadOnEveryPage: true }),
    { host: 'studio.plandalf.dev', mode: 'test', loadOnEveryPage: true })
})

test('rejects unsafe settings', () => {
  for (const host of ['plandalf.dev', '.plandalf.dev', 'https://a.plandalf.dev', 'a.plandalf.dev:80', 'a.plandalf.dev.evil', 'a..plandalf.dev', 'a@b.plandalf.dev', '-a.plandalf.dev', 'a.plandalf.dev/x', null])
    assert.throws(() => settings({ host }))
  assert.throws(() => settings({ mode: 'preview' }))
  assert.throws(() => settings({ loadOnEveryPage: 'false' }))
})

test('price attributes', () => {
  assert.equal(priceKeys([]), undefined)
  assert.equal(priceKeys('course'), 'course')
  assert.equal(priceKeys(['course', 'print']), 'course,print')
})
