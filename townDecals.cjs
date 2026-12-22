// Original printed signs for apartment blocks. Canvas atlas, not loaded from the network.
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
 const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try {
 const p=await b.newPage()
 const data=await p.evaluate(()=>{
  const c=document.createElement('canvas');c.width=c.height=1024
  const g=c.getContext('2d')
  let seed=525
  function rnd(){seed=Math.imul(seed,1664525)+1013904223|0;return(seed>>>0)/4294967296}
  const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
  const print=(s,x,y,w,col='#e8e9df',style='bold')=>{g.font=style+' '+w+'px Arial';g.fillStyle=col;g.textAlign='center';g.fillText(s,x,y)}
  const line=(x,y,w,h,col)=>{g.strokeStyle=col;g.lineWidth=5;g.strokeRect(x,y,w,h)}
  rect(0,0,1024,1024,'#1e2d32')
  for(let i=0;i<6;i++){
   const x=i%3*340,y=~~(i/3)*128
   rect(x,y,340,128,'#143e67');line(x+10,y+10,320,108,'#f6f7ed')
   print('ПОДЪЕЗД   '+(i+1),x+170,y+65,41)
   print('кв. '+(i*20+1)+' – '+(i+1)*20,x+170,y+103,28)
   for(let k=0;k<380;k++)rect(x+rnd()*334,y+rnd()*125,1+rnd()*3,rnd()*2,'#968b725d')
  }
  rect(0,256,1024,512,'#4a6260')
  rect(15,271,994,482,'#6d6961')
  print('О Б Ъ Я В Л Е Н И Я',512,328,49,'#ece9da')
  const slips=['УБОРКА СНЕГА','ПРОПАЛ КОТ','КУПЛЮ','КРУЖОК РИСОВАНИЯ','САНТЕХНИК','ОТКЛЮЧЕНИЕ ВОДЫ','СОБРАНИЕ','ГРАФИК','ВНИМАНИЕ']
  for(let i=0;i<24;i++){
   let w=117+rnd()*157,h=106+rnd()*124
   g.save();g.translate(124+rnd()*778,450+rnd()*165);g.rotate(rnd()*.42-.21)
   rect(-w/2+4,-h/2+5,w,h,'#100f0d6a')
   rect(-w/2,-h/2,w,h,['#dad5bc','#9db2b0','#e5e2d9','#bfbbac','#d2b394','#bdb86d'][~~(rnd()*6)])
   const ink=['#302c27','#831f17','#13366c'][~~(rnd()*3)]
   const text=slips[i%slips.length]
   print(text,0,-h/2+h*.2,Math.min(w*.124,w/(text.length*.74)),ink)
   for(let j=0;j<8;j++)rect(-w*.38,-h*.18+j*.06*h,w*(.45+.31*rnd()),rnd()*3+2,ink+'ae')
   if(rnd()>.54)for(let j=0;j<7;j++)rect(-w*.4+j*w*.125,h*.334,1,h*.163,'#27231c')
   rect(-3,-h*.47,6,6,'#583b32')
   g.restore()
  }
  for(let i=0;i<13;i++){
   let x=i*78
   rect(x,768,78,128,'#2f444d');line(x+6,803,66,58,'#a3a797')
   print(String(i+17),x+39,846,42)
  }
  rect(0,896,512,128,'#d9c474');line(7,903,498,114,'#3c3230')
  print('ВНИМАНИЕ',256,958,48,'#342d25')
  print('ВОЗМОЖЕН СХОД СНЕГА',256,1000,31,'#342d25')
  rect(512,896,512,128,'#ece5ce');line(522,906,492,108,'#6d2d23')
  print('ГАЗ',768,991,83,'#7a211b')
  const d=g.getImageData(0,0,1024,1024)
  for(let i=0;i<d.data.length;i+=4){let n=7*rnd()-3.5;for(let j=0;j<3;j++)d.data[i+j]+=n}
  g.putImageData(d,0,0)
  return c.toDataURL('image/jpeg',.91)
 })
 fs.writeFileSync('townLabels.jpg',Buffer.from(data.split(',')[1],'base64'))
 fs.writeFileSync('townLabels.js','export default '+JSON.stringify(data)+'\n')
 } finally {await b.close()}
})()
