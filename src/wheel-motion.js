export const STARTUP_MS = 600
export const COAST_MS = 2000
export const BRAKE_MS = 2800
export const SPIN_MS = STARTUP_MS + COAST_MS + BRAKE_MS
export const SETTLE_MS = 600
export const FULL_TURNS = 6


const weightedDuration = STARTUP_MS / 2 + COAST_MS + BRAKE_MS / 2

export const normalizeAngle = angle => ((angle % 360) + 360) % 360
const clamp = value => Math.min(1, Math.max(0, value))
const smooth = t => t * t * (3 - 2 * t)

// Tích phân của vận tốc: vào ga êm, chạy đều, rồi hãm dần về 0.
function distanceAt(elapsed) {
  if (elapsed < STARTUP_MS) {
    const u = clamp(elapsed / STARTUP_MS)
    return STARTUP_MS * u ** 3 * (1 - u / 2) / weightedDuration
  }

  if (elapsed < STARTUP_MS + COAST_MS) {
    return (elapsed - STARTUP_MS / 2) / weightedDuration
  }

  const u = clamp((elapsed - STARTUP_MS - COAST_MS) / BRAKE_MS)
  return (STARTUP_MS / 2 + COAST_MS + BRAKE_MS * (u - u ** 3 + u ** 4 / 2)) / weightedDuration
}

function boundaryTime(from, to, fraction) {
  for (let i = 0; i < 12; i++) {
    const middle = (from + to) / 2
    if (distanceAt(middle) < fraction) from = middle
    else to = middle
  }
  return (from + to) / 2
}

export function createSpinMotion(start, target, step) {
  const offset = normalizeAngle(target - start)
  const labelTurn = normalizeAngle(offset + 180) - 180
  const travel = FULL_TURNS * 360 + offset
  const duration = SPIN_MS
  const hold = SETTLE_MS
  let previousTime = 0
  let previousBoundary = Math.floor((start + step / 2) / step)
  let lastTick = -Infinity

  return {
    endAngle: start + travel, 
    duration,
    hold,
    sample(elapsed) {
      const progress = distanceAt(elapsed)
      const angle = start + travel * progress
      const boundary = Math.floor((angle + step / 2) / step)

      if (boundary > previousBoundary) {
        const fraction = (boundary * step - step / 2 - start) / travel
        lastTick = boundaryTime(previousTime, elapsed, fraction)
        previousBoundary = boundary
      }
      previousTime = elapsed

      const tickAge = elapsed - lastTick
      const pointerTilt = tickAge < 92
        ? 4.8 * Math.sin(tickAge / 92 * Math.PI) * Math.exp(-tickAge / 175)
        : 0
      const settle = smooth(clamp((elapsed - (duration - 920)) / 920))

      return {
        angle,
        labelCounter: -start - labelTurn * settle,
        pointerTilt,
      }
    },
  }
}

