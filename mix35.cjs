const {chromium}=require('playwright'),fs=require('node:fs'),{execFileSync}=require('node:child_process')
;(async()=>{
const states=JSON.parse(fs.readFileSync('take35/drives.json','utf8'))
console.log('Frames',states.length,'edits',states.flatMap((v,i)=>i&&states[i-1].segment!==v.segment?[i/30]:[]))
execFileSync(fs.existsSync('./esbuild')?'./esbuild':'esbuild',['soundtrack35.js','--bundle','--outfile=take35/sound-bundle.js'])
const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try{
const p=await b.newPage()
p.on('console',m=>console.log(m.text().slice(0,185)))
await p.addScriptTag({path:'take35/sound-bundle.js'})
const v=await p.evaluate(data=>bounce(data),states)
const audio=Buffer.from(v,'base64')
require('node:assert/strict').equal(audio.byteLength,states.length*1600*2*4)
fs.writeFileSync('take35/mix.raw',audio)
}finally{await b.close()}
})()
