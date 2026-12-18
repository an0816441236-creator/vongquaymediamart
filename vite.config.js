import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
 base:'/',appType:'spa',plugins:[vue()],build:{assetsInlineLimit:5000000, modulePreload:false,chunkSizeWarningLimit:8000}
})
