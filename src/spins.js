const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const validCode = /^[A-Z0-9]{3}-[A-Z0-9]{8}$/

function createCode() {
  let value = ''
  const bytes = new Uint8Array(16)
  while (value.length < 11) {
    crypto.getRandomValues(bytes)
    for (const byte of bytes) {
      // Chỉ dùng 252 giá trị đầu để 36 ký tự có xác suất bằng nhau.
      if (byte >= 252) continue
      value += alphabet[byte % alphabet.length]
      if (value.length === 11) break
    }
  }
  return value.slice(0, 3) + '-' + value.slice(3)
}

export function spinStorageKey(path) {
  const route = path.split(/[?#]/, 1)[0].replace(/\/+$/, '').toLowerCase()
  return 'mediamart:spin:' + route
}

export function loadSpin(path) {
  const code = localStorage.getItem(spinStorageKey(path))
  if (code === null) return null
  if (!validCode.test(code)) throw new Error('Mã nhận thưởng đã lưu không hợp lệ.')
  return { code }
}

export async function reserveSpin(path) {
  const key = spinStorageKey(path)
  function reserve() {
    const previous = loadSpin(path)
    if (previous) return { record: previous, accepted: false }
    const code = createCode()
    localStorage.setItem(key, code)
    const record = loadSpin(path)
    if (!record) throw new Error('Không lưu được lượt quay.')
    return { record, accepted: record.code === code }
  }
  // Khóa riêng từng đường dẫn khi có nhiều tab cùng mở vòng quay.
  const locks = globalThis.navigator?.locks
  return locks ? locks.request(key, reserve) : reserve()
}
