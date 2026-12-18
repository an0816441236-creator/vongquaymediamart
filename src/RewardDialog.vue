<script setup>
import {computed, nextTick, ref} from 'vue'
import Brand from './Brand.vue'
import invitation from './assets/invitation.webp'

const props=defineProps({
  prize:{type:Object,required:true},
  code:{type:String,required:true}
})
const modal=ref(null)
const showingCode=ref(false)
const copyState=ref('')
const codeText=ref(null)
const showRing=computed(()=>props.prize.gold && !showingCode.value)
const value=computed(()=>props.prize.gold
  ? props.prize.name
  : new Intl.NumberFormat('vi-VN').format(props.prize.voucher * 1_000_000) + ' ₫')
function close(){modal.value?.close()}
async function open(){
  if(!props.code || modal.value?.open) return
  showingCode.value=false
  copyState.value=''
  await nextTick()
  modal.value?.showModal()
}
async function copyCode(){
  try {
    await navigator.clipboard.writeText(props.code)
    copyState.value='Đã sao chép'
  } catch {
    if(!codeText.value) return
    const range=document.createRange()
    range.selectNodeContents(codeText.value)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copyState.value=document.execCommand('copy')?'Đã sao chép':'Sao chép mã'
  }
}
defineExpose({open})
</script>
<template>
  <dialog ref="modal" aria-labelledby="result" aria-describedby="award"
    @click.self="close">
    <article class="presentation" :class="{jewel:showRing}">
      <img v-show="!showRing" class="art" :src="invitation" alt="" width="1086" height="1448" decoding="sync" />
      <img v-if="prize.gold" v-show="showRing" class="art" :src="prize.icon" alt="" width="1086" height="1448" decoding="sync" />
      <Brand class="winner-logo" />
      <h2 id="result">{{showingCode?'Mã nhận thưởng':'Chúc mừng bạn!'}}</h2>
      <div v-if="!showRing" class="flourish">
        <i></i><span v-if="showingCode" aria-hidden="true">✦</span>
        <span v-else class="announcement">Trúng thưởng</span><i></i>
      </div>
      <div id="award" aria-live="polite" :class="showRing ? 'gold-name' : 'inscription'">
        <template v-if="showingCode">
          <span class="code-prize">{{prize.name}}</span>
          <strong class="reward-code" ref="codeText">{{code}}</strong>
        </template>
        <template v-else>
          <span v-if="prize.voucher">Voucher</span>
          <span v-if="showRing">Trúng thưởng <strong>{{value}}</strong></span>
          <strong v-else>{{value}}</strong>
        </template>
      </div>
      <div aria-hidden="true" class="sparkles">
        <i v-for="n in 5" :key="n"></i>
      </div>
      <div class="actions">
        <button class="close" type="button" @click="close">Đóng</button>
        <button class="primary" type="button" @click="showingCode ? copyCode() : showingCode=true">
          {{showingCode ? copyState || 'Sao chép mã' : 'Nhận thưởng'}}
        </button>
      </div>
    </article>
  </dialog>
</template>
<style scoped>
dialog{
  margin:auto; padding:1px; border:0; isolation:isolate;
  width:min(91vw,65svh,440px); max-width:none; max-height:none;
  border-radius:20px; color:#fff1bd; overflow:hidden;
  background:linear-gradient(145deg,#996022,#fff0b4 16%,#9c5d22 37%,#ffe5a3 68%,#9e5e2d 84%,#ffe79e);
  box-shadow:0 25px 96px #110000ab,0 0 36px #ffbc4b20;
}
dialog::backdrop{background:#160003b8;backdrop-filter:blur(7px)}
.presentation{
  container-type:inline-size; position:relative; isolation:isolate;
  width:100%; aspect-ratio:3/4; overflow:hidden; border-radius:19px;
  background:#300006;
}
.art{position:absolute;inset:0;width:100%;height:100%;z-index:-1;object-fit:cover}
.presentation:after{
  position:absolute;inset:1.65cqw;content:'';pointer-events:none;
  border:1px solid #f1c17459;border-radius:14px;
}
.winner-logo{
  position:absolute;top:7.4%;left:34%;width:32%;display:block;
  filter:brightness(.92) sepia(.48) saturate(1.45);
}
h2{
  position:absolute;top:14%;width:100%;margin:0;padding:0;
  font:700 11.4cqw/1.18 'Cormorant Garamond',serif;
  letter-spacing:-.035em;white-space:nowrap;
  background:linear-gradient(#f1c175 3%,#fffbe6 43%,#ffebbd 62%,#e7a44f 96%);
  background-clip:text;color:transparent;filter:drop-shadow(0 2px 4px #36040090);
}
.flourish,.gold-name{position:absolute;left:0;width:100%;top:25.6%;display:flex;align-items:center;justify-content:center;gap:3cqw;color:#ffdc91}
.flourish i,.gold-name:before,.gold-name:after{
  content:'';height:1px;width:18cqw;background:linear-gradient(to right,transparent,#e6ae61);
}
.flourish i:last-child,.gold-name:after{transform:rotate(180deg)}
.flourish span{font-size:4.1cqw;line-height:1}
.flourish .announcement,.gold-name{font-size:5.2cqw;font-weight:500;line-height:1.3}
.flourish:has(.announcement),.gold-name{top:24.8%}
.gold-name strong{font-weight:700}
.gold-name:before,.gold-name:after{width:10cqw}
.inscription{
  position:absolute;top:45%;left:50%;transform:translate(-50%,-50%);
  width:56%;display:flex;flex-direction:column;align-items:center;
  color:#5a200c;text-shadow:0 1px 0 #fff0b6a1;gap:1.1cqw;
}
.inscription span{
  font-size:3.45cqw;text-transform:uppercase;letter-spacing:.25em;
  padding-left:.25em;line-height:1.4;
}
.inscription strong{
  font:700 8.7cqw/1.09 'Be Vietnam Pro',sans-serif;
  letter-spacing:-.055em;white-space:nowrap;
}
.inscription .code-prize{font-size:3.35cqw;letter-spacing:.13em;padding-left:.13em}
.inscription .reward-code{
  font:700 6.35cqw/1.3 Consolas,'Courier New',monospace;
  letter-spacing:.02em;user-select:all;cursor:text;
}
.actions{
  position:absolute;top:81%;left:8%;width:84%;height:10.3%;
  display:grid;grid-template-columns:1fr 1.72fr;gap:3cqw;
}
.actions button{
  border-radius:999px;border:1px solid #ffedc2;
  font:700 3.8cqw/1 'Be Vietnam Pro',sans-serif;
  letter-spacing:.035em;text-transform:uppercase;
}
.actions .close{color:#f5dba3;border-color:#e5b566aa;background:#5900094d}
.actions .primary{
  color:#600e09;
  background:linear-gradient(112deg,#cb8e39,#ffdd8e 20%,#fff0c2 44%,#f0bf68 82%,#e3ac57);
  box-shadow:0 2px 0 #a66926,0 8px 20px #10000278,inset 0 1px 4px #fff1c6;
  text-shadow:0 1px #fff2c3;
}
.actions button:hover{filter:brightness(1.12)}
.actions button:active{transform:translateY(1px)}
.sparkles{pointer-events:none;position:absolute;inset:0}
.sparkles i{
 position:absolute;width:4.5cqw;aspect-ratio:1;background:#fffce0;
 clip-path:polygon(50% 0,57% 41%,100% 50%,57% 59%,50% 100%,43% 59%,0 50%,43% 41%);opacity:0;
}
.sparkles i:nth-child(1){top:33%;left:17.5%;--delay:.2s}
.sparkles i:nth-child(2){top:54%;right:10%;--delay:1.1s}
.sparkles i:nth-child(3){top:60%;left:44%;--delay:1.7s}
.sparkles i:nth-child(4){top:47%;left:9%;--delay:2.4s}
.sparkles i:nth-child(5){top:35%;left:77%;--delay:2.8s}
.jewel .sparkles i:nth-child(3){top:59%;left:37%}
@media(prefers-reduced-motion:no-preference){
 dialog[open]{animation:reveal .52s cubic-bezier(.18,.85,.28,1) both}
 dialog[open]::backdrop{animation:dim .35s ease both}
 dialog[open] .sparkles i{animation:glint 3.9s var(--delay) ease-in-out infinite}
 dialog[open] .actions{animation:arrive .45s .26s ease-out backwards}
}
@keyframes reveal{from{opacity:0;transform:translateY(18px) scale(.94)} to{opacity:1;transform:none}}
@keyframes dim{from{opacity:0}to{opacity:1}}
@keyframes arrive{from{opacity:0;transform:translateY(8px)}}
@keyframes glint{0%,24%,100%{opacity:0;transform:scale(.2)}12%{opacity:1;transform:scale(1.15)}}
</style>
