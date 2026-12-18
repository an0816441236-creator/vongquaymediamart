<script setup>
import {ref, shallowRef, computed, nextTick, onBeforeUnmount} from 'vue'
import {createSpinMotion, normalizeAngle} from './wheel-motion.js'
import {sectors} from './campaign.js'
import {loadSpin, reserveSpin, spinStorageKey} from './spins.js'
import WheelGlobe from './WheelGlobe.vue'
import Brand from './Brand.vue'
import RewardDialog from './RewardDialog.vue'
const props=defineProps({
  prizeIndex:{type:Number,required:true},
  campaignPath:{type:String,required:true}
})
const step=360/sectors.length
const target=normalizeAngle(-props.prizeIndex*step)
const restingFrame=angle=>({angle, labelCounter:-angle,phase:'idle',pointerTilt:0,highlight:0})
const motion=shallowRef(restingFrame(0))
const winningIndex=ref(null), record=ref(null), spinning=ref(false), modal=ref()
const storageError=ref(false)
const prize=computed(()=>sectors[props.prizeIndex])
let frame=0, resetVisibleClock=null, disposed=false

function restoreSpin(event){
  if(spinning.value || record.value) return
  if(event?.type==='storage' && event.key!==spinStorageKey(props.campaignPath)) return
  try {
    record.value=loadSpin(props.campaignPath)
    if(record.value) motion.value=restingFrame(target)
    storageError.value=false
  } catch {
    storageError.value=true
  }
}
restoreSpin()
window.addEventListener('storage',restoreSpin)
window.addEventListener('pageshow',restoreSpin)
window.addEventListener('focus',restoreSpin)
onBeforeUnmount(()=>{
 disposed=true
 window.removeEventListener('storage',restoreSpin)
 window.removeEventListener('pageshow',restoreSpin)
 window.removeEventListener('focus',restoreSpin)
 cancelAnimationFrame(frame)
 if(resetVisibleClock)document.removeEventListener('visibilitychange',resetVisibleClock)
})
function animateSpin(target) {
  const path = createSpinMotion(motion.value.angle, target, step)
  let elapsed = 0
  let lastVisibleFrame = null

  // Nếu đổi tab trong lúc quay hoặc dừng, tiếp tục đếm phần thời gian thực sự nhìn thấy.
  resetVisibleClock = () => { lastVisibleFrame = null }
  document.addEventListener('visibilitychange', resetVisibleClock)

  return new Promise(resolve => {
    function tick(now) {
      if (lastVisibleFrame !== null && !document.hidden) elapsed += Math.max(0, now - lastVisibleFrame)
      lastVisibleFrame = document.hidden ? null : now
      if (elapsed < path.duration) {
        motion.value = { ...path.sample(elapsed), phase: 'spinning', highlight: 0 }
      } else {
        const progress = Math.min(1, (elapsed - path.duration) / path.hold)
        motion.value = {
          ...restingFrame(path.endAngle),
          phase: 'landing',
          highlight: 0.8 * Math.sin(Math.PI * progress),
        }
        if (progress === 1) {
          document.removeEventListener('visibilitychange', resetVisibleClock)
          resetVisibleClock = null
          resolve()
          return
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  })
}

async function spin(){
  if(spinning.value || record.value) return
  spinning.value=true
  let reservation
  try {
    reservation=await reserveSpin(props.campaignPath)
  } catch {
    storageError.value=true
    spinning.value=false
    return
  }
  if(disposed) return
  storageError.value=false
  if(reservation.accepted){
    winningIndex.value=props.prizeIndex
    await animateSpin(target)
    motion.value=restingFrame(motion.value.angle)
    winningIndex.value=null
  } else {
    motion.value=restingFrame(target)
  }
  record.value=reservation.record
  spinning.value=false
  await nextTick()
  if(reservation.accepted) modal.value?.open()
}
</script>
<template>
<main>
 <header>
  <Brand/>
  <h1>Vòng quay may mắn</h1>
  <div class="rule" aria-hidden="true">✦</div>
 </header>
 <section :aria-busy="spinning">
  <WheelGlobe :motion="motion" :winning-index="winningIndex"/>
 </section>
 <div class="controls">
  <button class="play" :disabled="spinning || !!record" :aria-busy="spinning" @click="spin">
    {{spinning ? 'Đang quay…' : record ? 'Hết lượt quay' : storageError ? 'Thử lại' : 'Quay ngay'}}
  </button>
  <button v-if="record" class="review" @click="modal.open()">Xem lại kết quả</button>
  <span v-if="storageError" role="alert">Cần bật lưu trữ trên trình duyệt để lưu lượt quay.</span>
 </div>
 <RewardDialog ref="modal" :prize="prize" :code="record?.code || ''"/>
</main>
</template>
