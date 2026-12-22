// src/*.js 와 three.js 를 한 장짜리 index.html 로 합친다. node build.mjs
import fs from 'fs';
let t=fs.readFileSync('vendor/three.module.min.js','utf8');const i=t.lastIndexOf('export{'),ex=t.slice(i+7,t.lastIndexOf('}'));
t=`const THREE=(()=>{${t.slice(0,i)};return{${ex.split(',').map(s=>{const[a,b]=s.trim().split(/\s+as\s+/);return`${b||a}:${a}`}).join(',')}}})();`;
const src=fs.readdirSync('src').filter(f=>f.endsWith('.js')).sort().map(f=>`// ---- ${f}\n`+fs.readFileSync('src/'+f,'utf8')).join('\n');fs.writeFileSync('shots/_check.js','(()=>{'+src+'\n})()');
const html=fs.readFileSync('src/template.html','utf8').replace('/*STYLE*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*GAME*/',()=>(fs.readFileSync('vendor/peerjs.min.js','utf8').replace(/\/\/# sourceMappingURL.*/,'')+'\n;'+t+'\n(()=>{"use strict";'+src+'\n})();').replace(/<\/script/gi,'<\\/script'));
fs.writeFileSync('index.html',html);console.log('index.html',(html.length/1024|0)+'KB');
