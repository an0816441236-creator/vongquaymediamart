import fs from 'node:fs'
import path from 'node:path'
const read = file => fs.readFileSync(path.join('dist',file),'utf8')
const html=read('index.html')
 .replace(/<script[^>]+src="([^"]+)"[^>]*><\/script>/,(_,src)=>'<script type="module">'+read(src)+'</script>')
 .replace(/<link[^>]+href="([^"]+\.css)"[^>]*>/,(_,src)=>'<style>'+read(src)+'</style>')
fs.writeFileSync('MediaMart.html',html)
for (let i=1; i<=3; i++) fs.writeFileSync('vong-quay-68MiAr'+i+'.html', html)
