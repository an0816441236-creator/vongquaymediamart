import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadSpin, reserveSpin, spinStorageKey } from './src/spins.js'

const routes = [1, 2, 3].map(n => '/vong-quay-68MiAr' + n)
const saved = new Map()
const storage = {
  getItem: key => saved.get(key) ?? null,
  setItem: (key, value) => saved.set(key, value),
}
Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true })

test('mỗi đường dẫn có một lượt và mã giữ nguyên sau khi tải lại', async () => {
  saved.clear()
  for (const path of routes) {
    assert.equal(loadSpin(path), null)
    const { record, accepted } = await reserveSpin(path)
    assert.ok(accepted)
    assert.match(record.code, /^[A-Z0-9]{3}-[A-Z0-9]{8}$/)
    const other = await reserveSpin(path.toUpperCase() + '/?utm_source=test#abc')
    assert.deepEqual(other, { record, accepted: false })
    assert.equal(saved.get(spinStorageKey(path)), record.code)
  }
  const reloaded = await import('./src/spins.js?reload')
  for (const path of routes) assert.deepEqual(reloaded.loadSpin(path), loadSpin(path))
  assert.equal(saved.size, 3)
})

test('hai lần đặt lượt đồng thời dùng cùng khóa và chỉ cấp một mã', async () => {
  saved.clear()
  const path = routes[1]
  const keys = []
  let tail = Promise.resolve()
  navigator.locks = {
    request(key, callback) {
      keys.push(key)
      return tail = tail.then(callback)
    },
  }
  const [first, second] = await Promise.all([reserveSpin(path), reserveSpin(path)])
  assert.deepEqual(keys, [spinStorageKey(path), spinStorageKey(path)])
  assert.ok(first.accepted)
  assert.deepEqual(second, { accepted: false, record: first.record })
  delete navigator.locks
})

test('không âm thầm cấp lại lượt nếu dữ liệu hỏng hoặc không lưu được', async t => {
  saved.clear()
  const path = routes[0]
  saved.set(spinStorageKey(path), 'bad')
  assert.throws(() => loadSpin(path))
  await assert.rejects(reserveSpin(path))
  assert.equal(saved.get(spinStorageKey(path)), 'bad')
  saved.clear()
  const write = t.mock.method(storage, 'setItem', () => {})
  await assert.rejects(reserveSpin(path))
  write.mock.mockImplementation(() => { throw new Error('quota') })
  await assert.rejects(reserveSpin(path), /quota/)
  t.mock.method(storage, 'getItem', () => { throw new Error('blocked') })
  await assert.rejects(reserveSpin(path), /blocked/)
})
