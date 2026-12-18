<script setup>
import {useId} from 'vue'
const id='word-'+useId()
import logo from './assets/brand.png'
defineProps({symbol:Boolean})
</script>
<template>
  <svg v-if="symbol" viewBox="-34 -34 68 68" role="img" aria-label="MediaMart" fill="white">
    <circle r="8.2"/>
    <path v-for="n in 7" :key="n" :transform="'rotate('+(n-1)*360/7+')'"
      d="M-11-27 L-5-33 Q8-27 10-14 Q3-24 -11-27Z"/>
  </svg>
  <svg v-else viewBox="21 171 406 73" role="img" aria-label="MediaMart" class="logo">
    <defs>
      <filter :id="id" color-interpolation-filters="sRGB">
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 1.15 0 0 -.15"/>
      </filter>
    </defs>
    <image :href="logo" width="447" height="447" :filter="'url(#'+id+')'"/>
  </svg>
</template>

