<script setup>
import Ticket from './Ticket.vue'
import Brand from './Brand.vue'
import { sectors } from './campaign.js'

const props=defineProps({
  motion: { type: Object, required: true },
  winningIndex: { type: Number, default: null },
})

const cx = 240
const cy = 252
const radius = 210
const step = 360 / sectors.length

function point(degrees, distance) {
  const radians = degrees * Math.PI / 180
  return [cx + Math.sin(radians) * distance, cy - Math.cos(radians) * distance]
}

function wedge(index, distance) {
  const angle = index * step
  const start = point(angle - step / 2, distance)
  const end = point(angle + step / 2, distance)
  return 'M ' + cx + ' ' + cy + ' L ' + start.join(' ') +
    ' A ' + distance + ' ' + distance + ' 0 0 1 ' + end.join(' ') + ' Z'
}

// Vị trí tâm nội dung theo chiều kim đồng hồ, tính từ kim trên cùng.
// Bù khoảng trống bên dưới kim và giữ các nhãn cách đường chia ô.
const centers = [
 [0,-146],[89,-126],[146,-47],[150,47],[90,122],
 [0,145],[-90,122],[-150,47],[-146,-47],[-89,-126]
]
const offsets = centers.map(([x,y],i)=>{
 const [px,py]=point(i*step,149)
 return [x+cx-px,y+cy-py]
})
function place(s){
 const counter=props.motion.labelCounter
 const t=((s.index-counter/step)%10+10)%10
 const i=Math.floor(t)%10, f=t-Math.floor(t)
 const offset=axis=>offsets[i][axis]*(1-f)+offsets[(i+1)%10][axis]*f
 const top=Math.max(0,1-Math.min(t,10-t))
 const lift=s.voucher?top*7:s.gold?top*3:0
 const scale=s.voucher?1-.05*top:1
 return 'translate('+s.x+' '+s.y+') rotate('+counter+') translate('+offset(0)+' '+(offset(1)-lift)+') scale('+scale+')'
}
const slots = sectors.map((sector, index) => {
  const [x, y] = point(index * step, 149)
  return { ...sector,index,x,y,path:wedge(index,radius) }
})
const ivorySlots=slots.filter(s=>s.index%2)
const lamps=Array.from({length:48},(_,i)=>point(i*360/48,221.5))
</script>

<template>
<svg class="wheel" viewBox="0 0 480 514" role="img" :aria-label="'Vòng quay may mắn MediaMart. '+sectors.map(i=>i.name).join(', ')">
 <defs>
   <clipPath id="gold-band">
     <path clip-rule="evenodd" d="M389 846C389 718 682 718 682 846Q682 939 535 939Q389 939 389 846Z
       M447 836C492 811 580 811 625 836C582 861 490 861 447 836Z"/>
   </clipPath>
   <linearGradient id="metal" x1=".08" y1="0" x2=".85" y2="1">
    <stop stop-color="#9c470d"/><stop offset=".12" stop-color="#ffda84"/><stop offset=".19" stop-color="#fff9de"/>
    <stop offset=".3" stop-color="#e19032"/><stop offset=".42" stop-color="#ffd780"/><stop offset=".49" stop-color="#fff7c4"/>
    <stop offset=".65" stop-color="#bd631b"/><stop offset=".74" stop-color="#ffe899"/><stop offset=".92" stop-color="#ffcc6a"/><stop offset="1" stop-color="#ad4708"/>
   </linearGradient>
   <linearGradient id="base"><stop stop-color="#8d3707"/><stop offset=".08" stop-color="#ffbc54"/><stop offset=".2" stop-color="#fff2bc"/><stop offset=".44" stop-color="#d37a20"/><stop offset=".84" stop-color="#ffdf86"/><stop offset="1" stop-color="#87320a"/></linearGradient>
   <radialGradient id="ruby" gradientUnits="userSpaceOnUse" cx="240" cy="252" r="212">
    <stop stop-color="#720011"/><stop offset=".63" stop-color="#c0071b"/><stop offset=".92" stop-color="#a90012"/><stop offset="1" stop-color="#740011"/>
   </radialGradient>
   <radialGradient id="pearl" gradientUnits="userSpaceOnUse" cx="240" cy="252" r="212">
    <stop stop-color="#e7a64c"/><stop offset=".5" stop-color="#fff3d9"/><stop offset=".84" stop-color="#fffaf2"/><stop offset="1" stop-color="#f6d496"/>
   </radialGradient>
   <radialGradient id="gem" cx=".4" cy=".24" r=".82"><stop stop-color="#fb3c33"/><stop offset=".68" stop-color="#bf0014"/><stop offset="1" stop-color="#6d000c"/></radialGradient>
   <linearGradient id="rim-gold" x1=".22" y1="0" x2=".78" y2="1">
     <stop stop-color="#ffeb9c"/><stop offset=".14" stop-color="#d38021"/>
     <stop offset=".29" stop-color="#fff2b4"/><stop offset=".39" stop-color="#f7bc55"/>
     <stop offset=".57" stop-color="#bd620c"/><stop offset=".71" stop-color="#ffc45b"/>
     <stop offset=".84" stop-color="#fff1ab"/><stop offset="1" stop-color="#c17118"/>
   </linearGradient>
   <linearGradient id="rim-bevel" x2="0" y2="1">
     <stop stop-color="#fff8d8"/><stop offset=".5" stop-color="#ffda78"/>
     <stop offset="1" stop-color="#dfa039"/>
   </linearGradient>
   <radialGradient id="lamp-track">
     <stop offset=".94" stop-color="#803207"/><stop offset=".963" stop-color="#a34a0c"/>
     <stop offset=".98" stop-color="#b5570b"/><stop offset="1" stop-color="#782d04"/>
   </radialGradient>
   <radialGradient id="light">
     <stop offset=".34" stop-color="#fff7bb"/><stop offset=".60" stop-color="#ffc041" stop-opacity=".8"/>
     <stop offset="1" stop-color="#ffad18" stop-opacity="0"/>
   </radialGradient>
 </defs>
 <ellipse cx="240" cy="501" rx="120" ry="8" fill="#550008" opacity=".43"/>
 <path d="M129 486H351v10C348 506 132 506 129 496Z" fill="url(#base)" stroke="#ffdc80"/>
 <ellipse cx="240" cy="486" rx="111" ry="8" fill="url(#metal)" stroke="#fff0c6"/>
 <path d="M204 462H276L289 484Q240 490 191 484Z" fill="url(#base)"/>
 <!-- Các lớp viền cố định phủ lên nhau để tránh khe hở ở tỉ lệ lẻ. -->
 <circle cx="240" cy="255" r="236" fill="#832b05"/>
 <circle cx="240" cy="252" r="236" fill="url(#rim-bevel)"/>
 <circle cx="240" cy="252" r="234" fill="url(#rim-gold)"/>
 <circle cx="240" cy="252" r="229" fill="#ffe194"/>
 <circle cx="240" cy="252" r="228" fill="url(#lamp-track)"/>
 <g class="rim" :data-phase="motion.phase" aria-hidden="true">
   <g v-for="([x,y],i) in lamps" :key="i" :transform="'translate('+x+' '+y+')'">
     <circle r="4.8" fill="#d28931"/>
     <circle r="3.9" fill="#702500"/>
     <g class="rim-bulb" :style="{ '--lamp': (i % 12) - 12 }">
       <circle r="7" fill="url(#light)"/>
       <circle r="3.8" fill="#fffde5"/>
     </g>
     <circle v-if="motion.phase === 'landing'" r="8.5" fill="url(#light)" :opacity="motion.highlight"/>
   </g>
 </g>
 <circle cx="240" cy="252" r="215" fill="#fff0aa"/>
 <circle cx="240" cy="252" r="213.5" fill="url(#metal)"/>
 <circle cx="240" cy="252" r="210" fill="url(#ruby)"/>
 <g data-disc :class="{rotating:motion.phase==='spinning'}" :transform="'rotate('+motion.angle+' 240 252)'">
  <path v-for="s in ivorySlots" :key="s.index" :d="s.path" fill="url(#pearl)"/>
  <!-- Vẽ mỗi đường phân cách đúng một lần. -->
  <path v-for="i in ivorySlots.length" :key="'spoke'+i" d="M240 42V462"
    :transform="'rotate('+((i-.5)*step)+' 240 252)'" stroke="#e8a83e" stroke-width="2.6"/>
  <path v-if="winningIndex!==null" :d="slots[winningIndex].path" :opacity="motion.highlight" fill="#ffed9355" stroke="#fffece" stroke-width="4"/>
  <g v-for="s in slots" :key="'label'+s.index" :transform="place(s)"
   :fill="s.index%2?'#660d0a':'#fff8e0'" text-anchor="middle">
    <Ticket v-if="s.voucher" :amount="s.voucher" x="-39" y="-26.325" width="78" height="52.65"/>
    <g v-else-if="s.wish" fill="#fff3c8">
     <text v-for="(line,k) in s.label" :key="line" x="0" :y="-12+17*k" font-size="14.5">{{line}}</text>
    </g>
    <g v-else>
     <svg v-if="s.gold" x="-33" y="-33" width="66" height="44" viewBox="384 745 303 202" class="ring">
       <image :href="s.icon" width="1086" height="1448" clip-path="url(#gold-band)"/>
     </svg>
     <image v-else :href="s.icon" :x="-s.size/2" :y="(s.label.length===1?-10:-16)-s.size/2"
       :width="s.size" :height="s.size" style="mix-blend-mode:multiply"/>
     <text v-for="(line,k) in s.label" :key="line" x="0"
      :y="s.label.length===1?29:20+k*16"
      :font-size="s.gold?15:s.index===1?13:s.label.length===1?15:14">{{line}}</text>
    </g>
  </g>
 </g>
 <circle cx="240" cy="252" r="210" fill="none" stroke="#b46514" stroke-width="4"/>
 <circle cx="240" cy="252" r="208.5" fill="none" stroke="#ffe8a1" stroke-width="2.5"/>
 <g class="hub">
  <circle cx="240" cy="252" r="43" fill="url(#metal)" stroke="#fff4b8" stroke-width="1.5"/>
  <circle cx="240" cy="252" r="36" fill="url(#gem)" stroke="#a64c0f" stroke-width="2"/>
  <circle cx="240" cy="252" r="33" fill="none" stroke="#ffcd6e"/>
  <Brand symbol x="214" y="226" width="52" height="52"/>
 </g>
 <g class="hub" :transform="'rotate('+motion.pointerTilt+' 240 20)'">
   <path d="M222 21a18 18 0 1 1 36 0Q256 34 240 60Q224 34 222 21" fill="url(#metal)" stroke="#fff3b2" stroke-width="1.5"/>
   <circle cx="240" cy="21" r="11" fill="url(#gem)" stroke="#a74e08"/>
   <ellipse cx="237" cy="16" rx="4" ry="2.4" fill="#fff9" />
 </g>
</svg>
</template>

<style scoped>
.ring{filter:drop-shadow(0 2px 2px #4a00078c)}
.rotating .ring,.rotating .ticket{filter:none}
/* Bốn dải sáng chạy theo chiều kim đồng hồ, mỗi dải cách nhau 12 bóng. */
.rim[data-phase="spinning"] .rim-bulb {
  animation: rim-chase 840ms linear infinite;
  animation-delay: calc(var(--lamp) * 70ms);
}
@keyframes rim-chase {
  0%, 16%, 100% { opacity: 1 }
  33% { opacity: .57 }
  52%, 84% { opacity: .06 }
}
@media (prefers-reduced-motion: reduce) {
  .rim[data-phase="spinning"] .rim-bulb {
    animation-duration: 1440ms;
    animation-delay: calc(var(--lamp) * 120ms);
  }
}
</style>




