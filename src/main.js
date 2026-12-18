import {createApp, h} from 'vue'
import {createRouter, createWebHashHistory, createWebHistory, RouterView} from 'vue-router'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/cormorant-garamond/700.css'
import LuckyWheel from './LuckyWheel.vue'
import {campaigns} from './campaign.js'
import './styles.css'

// Tệp HTML độc lập dùng phần sau dấu # để chuyển giải ngay trên máy.
const byFilename = campaigns.find(({path}) => location.pathname.endsWith(path + '.html'))
const standalone = location.protocol === 'file:' || location.pathname.endsWith('/MediaMart.html') || byFilename
const initial = byFilename ?? campaigns[0]
const router = createRouter({
  history: standalone ? createWebHashHistory() : createWebHistory(),
  routes: [
    {path:'/', redirect: initial.path},
    {path:'/index.html', redirect: campaigns[0].path},
    ...campaigns.map(({path, prizeIndex}) => ({
      path,
      component: LuckyWheel,
      props: {prizeIndex, campaignPath: path},
    })),
    {path:'/:missing(.*)*', component: {render: () => h('main', [h('h1', 'Đường dẫn không hợp lệ')])}},
  ],
})

createApp({
  render: () => h(RouterView, null, {
    default: ({Component, route}) => Component && h(Component, {key:route.path}),
  }),
}).use(router).mount('#app')
