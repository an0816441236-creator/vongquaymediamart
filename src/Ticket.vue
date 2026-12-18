<script setup>
import {useId} from 'vue'
defineProps({amount:{type:Number,required:true}})
const foil='foil-'+useId()
</script>
<template>
 <svg viewBox="0 0 160 108" class="ticket" :aria-label="'Voucher '+amount+' triệu đồng'" role="img">
  <defs>
   <linearGradient :id="foil" x1="0" y1="0" x2="1" y2=".65">
    <stop stop-color="#e2942c"/><stop offset=".18" stop-color="#ffdb73"/>
    <stop offset=".4" stop-color="#fff5bf"/><stop offset=".69" stop-color="#ffd675"/>
    <stop offset=".86" stop-color="#ffec9f"/><stop offset="1" stop-color="#e69b33"/>
   </linearGradient>
  </defs>
  <path d="M9 3H151Q157 3 157 9V43a11 11 0 0 0 0 22V99Q157 105 151 105H9Q3 105 3 99V65a11 11 0 0 0 0-22V9Q3 3 9 3Z"
   :fill="'url(#'+foil+')'" stroke="#fff3c3" stroke-width="3"/>
  <path d="M10 10H150V38Q128 54 150 70V98H10V70Q32 54 10 38Z" stroke="#af641e" fill="none" stroke-width="1.6"/>
  <g text-anchor="middle" fill="#87000b" font-weight="700">
   <text x="80" y="40" font-size="25" letter-spacing=".25">Voucher</text>
   <path d="M30 50H71 M89 50H130" stroke="#c07520" stroke-width="1.7"/>
   <path d="M80 44L86 50 80 56 74 50Z" fill="#af641e"/>
   <text x="80" y="85" font-size="34" letter-spacing="-1">{{amount}} triệu</text>
  </g>
 </svg>
</template>
