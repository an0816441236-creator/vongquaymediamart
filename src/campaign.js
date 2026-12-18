import rice from './assets/rice.png'
import air from './assets/air.png'
import blend from './assets/blend.png'
import fan from './assets/fan.png'
import oven from './assets/oven.png'
import gold from './assets/jewellery.webp'

const voucher = n => ({label:['Voucher', n+' triệu'], voucher:n})
export const sectors=[
 {label:['1 chỉ vàng'],icon:gold,gold:true},
 {label:['Quạt điều hòa','tích điện'],icon:fan,size:51},
 voucher(3),
 {label:['Lò vi sóng'],icon:oven,size:64},
 {label:['Chúc bạn','may mắn','lần sau'],wish:true},
 {label:['Nồi cơm'],icon:rice,size:56},
 voucher(2),
 {label:['Máy xay','sinh tố'],icon:blend,size:49},
 voucher(1),
 {label:['Máy lọc','không khí'],icon:air,size:46}
].map(item=>({...item,name:item.label.join(' ')}))

// Tra ô theo giải để việc sắp xếp lại vòng quay không làm đổi đường dẫn.
export const campaigns = [
  {path:'/vong-quay-68MiAr1', prizeIndex:sectors.findIndex(s => s.voucher === 2)},
  {path:'/vong-quay-68MiAr2', prizeIndex:sectors.findIndex(s => s.voucher === 3)},
  {path:'/vong-quay-68MiAr3', prizeIndex:sectors.findIndex(s => s.gold)},
]

