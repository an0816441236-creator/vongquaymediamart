import assert from 'node:assert/strict'
import {createSpinMotion} from './src/wheel-motion.js'
for (let i=0;i<10;i++) for (let j=0;j<10;j++) {
 const start=36*i
 const path=createSpinMotion(start,-36*j,36)
 assert.equal(path.endAngle-start,2160+((10-i+10-j)%10)*36)
 assert.equal((path.endAngle+j*36)%360,0)
 let last=start
 for(let t=0;t<=5400;t+=10){
  const {angle}=path.sample(t)
  assert(angle>=last-1e-7)
  last=angle
 }
 assert(Math.abs(last-path.endAngle)<1e-6)
}
console.log('100/100')
