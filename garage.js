import {paintOptions,validPaint} from './paint.js'
const cars=[
 ['BMW 525i E34','2.5 · Рядная шестёрка',0,'#596373'],
 ['ВАЗ-2101','1.2 · Лёгкий кузов',120,'#bf4822'],
 ['Mercedes-Benz S 500 W140','5.0 · V8',480,'#191a22'],
 ['ВАЗ-2109','1.5 · Передний привод',90,'#794043'],
 ['BMW M5 F10','4.4 · V8',620,'#204579'],
 ['Mercedes-Benz 300 D W123','3.0 · Дизель',260,'#976539'],
 ['Mercedes-Benz 300 SL','3.0 · Рядная шестёрка',750,'#adb5c0'],
 ['ВАЗ-2121 «Нива»','1.6 · Полный привод',180,'#d7aa41']
]
const cost=50,week=7*24*60*60*1000
export function garage(s,car,opt,save,resize,swap,prepare){
 validPaint(opt)
 const state=opt.garage??={}
 if(!Number.isSafeInteger(state.coins)||state.coins<0)state.coins=0
 state.owned=cars.map((_,i)=>!i||state.owned?.[i]===true)
 if(!Number.isInteger(state.chosen)||!state.owned[state.chosen])state.chosen=0
 if(!Number.isSafeInteger(state.until))state.until=0
 state.colors=cars.map((c,i)=>/^#[0-9a-f]{6}$/i.test(state.colors?.[i])?state.colors[i]:i?c[3]:opt.paint)
 const active=()=>state.until>Date.now()
 let inspect=state.chosen,loading=-1,failed=-1,serial=0
 function select(id){
  const ticket=++serial
  failed=loading=-1
  const job=prepare?.(id)
  if(!job){show(id);return}
  loading=id
  job.then(()=>{
   if(ticket!==serial||!s.garage)return
   loading=-1;show(id);resize();s.refreshGarage?.()
  },()=>{
   if(ticket!==serial||!s.garage)return
   loading=-1;failed=id;s.refreshGarage?.()
  })
 }
 const name=()=>cars[state.chosen][0]
 function show(id){
   inspect=id;s.carView=id;s.enamel=state.colors[id]
 }
 function cover(n){s.powder=n*.01;s.roadSnow=n*.003;opt.coating=n}
 cover(opt.coating);show(inspect);car.tune(inspect)
 function enter(open){
  if(!!s.garage===open)return
  serial++;loading=failed=-1;s.garage=open;s.angle=2.43;show(state.chosen);resize()
 }
 function reward(score){
   const gain=Math.max(1,Math.floor(score*(active()?1.5:1)/25))
   state.coins+=gain;save()
   return gain
 }
 function paint(color){
  if(!/^#[0-9a-f]{6}$/i.test(color))return
  state.colors[inspect]=s.enamel=color;save();resize()
 }
 function click(button){
   const d=button.dataset
   if(d.select!=null)select(+d.select)
   else if(d.rotate)s.angle=+d.rotate
   else if(d.color)paint(d.color)
   else if(d.cover!=null)cover(+d.cover)
   else if(d.pass!=null){
    if(!active()&&state.coins>=cost){state.coins-=cost;state.until=Date.now()+week}
   }else if(d.equip!=null){
    const price=state.owned[inspect]?0:cars[inspect][2]
    if(loading<0&&failed<0&&inspect!==state.chosen&&price<=state.coins){
     state.coins-=price;state.owned[inspect]=true;state.chosen=inspect
     car.tune(inspect);swap()
    }
   }else return false
   save();resize();return true
 }
 function html(range){
  const [title,type,price]=cars[inspect],owned=state.owned[inspect],here=inspect===state.chosen
  const need=price-state.coins
  const ends=new Date(state.until).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
  return '<div class="wallet"><strong>Гараж</strong><span>'+state.coins+' ₵</span></div>'+
  '<div class="modelList">'+cars.map(([title,type,price],i)=>
   '<button data-select="'+i+'" aria-pressed="'+(i===inspect)+'"><i style="background:'+state.colors[i]+'"></i><strong>'+title+'</strong><em>'+
    (loading===i?'Загрузка…':failed===i?'Повторить':state.chosen===i?'На дороге':state.owned[i]?'Куплено':price+' ₵')+'</em></button>').join('')+'</div>'+
   (loading>=0?'<p role="status">Загружается '+cars[loading][0]+'…</p>':failed>=0?'<p role="alert">Не удалось загрузить '+cars[failed][0]+'. Выбери машину ещё раз.</p>':'')+
   '<div class="line"><span>'+type+'</span><button class="equip" data-equip '+(loading>=0||failed>=0||here||!owned&&need>0?'disabled':'')+'>'+
  (here?'Выбрано':owned?'Выбрать':need>0?'Нужно ещё '+need+' ₵':'Купить за '+price+' ₵')+'</button></div>'+
  '<div class="club"><strong>Подписка «Клуб»</strong><span>+50% монет за дрифт</span>'+
   '<button data-pass '+(active()||state.coins<cost?'disabled':'')+'>'+(active()?'До '+ends:'7 дней · 50 ₵')+'</button></div>'+
  '<p>Заверши занос без удара. Каждые 25 очков приносят монету. Подписка без автопродления. Прогресс хранится в этом браузере.</p>'+
  paintOptions(s,{...opt,paint:s.enamel},range)
 }
 return {state,enter,reward,html,click,cover,paint,name}
}
