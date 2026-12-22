const {chromium}=require('playwright'),fs=require('node:fs'),{execFileSync}=require('node:child_process')
;(async()=>{
let n=fs.readFileSync('sound-qa/mix.mjs','utf8')
let m=n.slice(n.indexOf('import {makeSound}'),n.indexOf('const rate='))+';window.renderTest=async()=>{'+n.slice(n.indexOf('const rate='),n.indexOf('fs.writeFileSync'))+`
let u=new Uint8Array(buf.buffer),sOut=''
for(let i=0;i<u.length;i+=24000)sOut+=String.fromCharCode(...u.subarray(i,i+24000))
return btoa(sOut)}`
fs.writeFileSync('sound-qa/browser.js',m)
execFileSync(fs.existsSync('./esbuild')?'./esbuild':'esbuild',['sound-qa/browser.js','--bundle','--outfile=sound-qa/browser-bundle.js'])
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try{
const p=await b.newPage()
p.on('console',m=>console.log(m.text().slice(0,185)))
await p.addScriptTag({path:'sound-qa/browser-bundle.js'})
let v=await p.evaluate(()=>renderTest())
fs.writeFileSync('mix.raw',Buffer.from(v,'base64'))
}finally{await b.close()}
})()
