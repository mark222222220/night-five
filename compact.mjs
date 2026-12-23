// Produce mip levels and a compact set of existing distance meshes for touch devices.
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {gzipSync,gunzipSync,inflateSync,deflateSync} from 'node:zlib'
import {scan} from './scan.js'
import {rooms,skins} from './scans3.js'
import {bark} from './birch.js'
import {branch} from './frond.js'
import {images} from './townTextures.js'
import labels,{plates} from './townLabels.js'
import reflections from './reflections.js'
import {maps} from './e34Maps.js'
import {parts,payload} from './winterdata.js'
import bank from './townMesh.js'
import hands from './hands-data.js'
import cabin from './cabin-data.js'
import {samples} from './recordings.js'
const tmp=mkdtempSync(tmpdir()+'/snow-'),src=tmp+'/src',dst=tmp+'/mip'
const b64=data=>Buffer.from(data,'base64')
const encode=data=>data.toString('base64')
function mip(url,size=512,alpha=false){
 const target=alpha?'png':'jpeg'
 writeFileSync(src,b64(url.split(',').pop()))
 const options=['-Z',String(size),'-s','format',target,...(alpha?[]:['-s','formatOptions','83']),src,'--out',dst+'.'+target]
 execFileSync('sips',options,{stdio:'pipe'})
 return 'data:image/'+target+';base64,'+encode(readFileSync(dst+'.'+target))
}
const reduce=(src,size)=>Object.fromEntries(Object.entries(src).map(([k,url])=>[k,mip(url,size)]))
function pack(name,data){
 const b=gzipSync(JSON.stringify(data),{level:9})
 console.log(name,b.length)
 for(let start=0;start<b.length;start+=594000)
  writeFileSync('packs/'+name+'-'+String(start/594000).padStart(2,'0')+'.bin',b.subarray(start,start+594000))
}
mkdirSync('packs',{recursive:true})
try{
 pack('detail',{scan:reduce(scan,1024),bark:reduce(bark,768),skins:reduce(skins,1024),rooms:mip(rooms,1536)})
 if(!process.argv.includes('--detail-only')){
 pack('surfaces',{scan:reduce(scan,512),bark:reduce(bark,512),skins:reduce(skins,512),rooms:mip(rooms,1024)})
 pack('city',{branch:mip(branch,512,true),images:images.map(x=>mip(x,640)),plates:mip(plates,768),labels:mip(labels,768),reflections:mip(reflections,1024),maps:maps.map(x=>mip(x,512,x.startsWith('data:image/png')))})
 for(const d of Object.values(cabin.materials))for(const k of ['png','mask'])if(d[k]?.length>50000)d[k]=mip(d[k],512,true).split(',')[1]
 hands.maps=hands.maps.map(([n,v])=>{
  const raw=inflateSync(b64(v)),out=Buffer.alloc(n*n)
  for(let i=0;i<out.length;i++){
   const j=2*i-(i%4)+Math.floor(i/(2*n))*4*n
   out[i]=(raw[j]+raw[j+4]+raw[j+4*n]+raw[j+4*n+4]+2)>>2
  }
  return [n/2,encode(deflateSync(out))]
 })
 pack('cabin',{cabin,hands})
 // Low-pass then decimate PCM, preserving the original loop period.
 for(const row of Object.values(samples)){
  const [sr,hz,pcm]=row,bin=b64(pcm)
  if(bin.length<38000)continue
  const out=Buffer.alloc(2*Math.floor(bin.length/4))
  for(let i=0;i<out.length;i+=2)out.writeInt16LE((bin.readInt16LE(i*2)+bin.readInt16LE(i*2+2))>>1,i)
  row[0]=Math.round(sr/2);row[2]=encode(out)
 }
 pack('audio',{samples})
 const trees=inflateSync(b64(payload)),pieces=[],remaining={}
 let shift=0
 for(const [name,[start,n,m]] of Object.entries(parts)){
  if(name.endsWith('L0'))continue
  const slice=trees.subarray(start,start+n*20+m*4)
  remaining[name]=[shift,n,m];pieces.push(slice);shift+=slice.length
 }
 const raw=gunzipSync(b64(bank)),town=[]
 for(let a=0;a<raw.length;){
  const key=raw.toString('utf8',a,a+16).split('\0')[0]
  const n=raw.readUInt32LE(a+16),m=raw.readUInt32LE(a+20),end=(a+24+39*n+m*(n<65536?2:4)+3)&~3
  if(!/^(Flat\d+|Auto\d+)$/.test(key))town.push(raw.subarray(a,end))
  a=end
 }
 pack('district',{town:encode(gzipSync(Buffer.concat(town),{level:9})),parts:remaining,payload:encode(deflateSync(Buffer.concat(pieces),{level:9}))})
 }
}finally{rmSync(tmp,{recursive:true,force:true})}
