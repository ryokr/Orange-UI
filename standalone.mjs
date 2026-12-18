import {readFileSync,writeFileSync} from 'node:fs'
const read=path=>readFileSync('demo/dist/'+path,'utf8')
const page=read('index.html')
 .replace(/<script [^>]*src="([^"]+)"><\/script>/,(_,file)=>'<script type="module">'+read(file).replaceAll('</script','<\\/script')+'</script>')
 .replace(/<link rel="stylesheet" [^>]*href="([^"]+)">/,(_,file)=>'<style>'+read(file)+'</style>')
writeFileSync('Orange-UI.html',page)
