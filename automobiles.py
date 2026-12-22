"""Body shells, separate rolling wheels and tapered glazing for local traffic.
Local coordinates X right, Y up, Z to the tail. All measurements in metres.
"""
import math
from math import sin,cos,pi,sqrt
TAU=2*pi
paintset=[0x345264,0x2c5852,0x474a55,0x98988f,0x773532,0x364653,0xb3ac9f,0x3f4148,0x40514a,0x334e60,0x69302a,0x91918d,0x262e38,0x9a9c98,0x424853,0x305478]
tyre=0x191d22
rubber=0x11151a
steel=0x8d959c
snow=0xdbe2e5
ice=0x98a6b1
def clamp(v):return min(1,max(0,v))
def mix(a,b,t):
 return sum(int(min(255,max(0,round(((a>>i)&255)*(1-t)+((b>>i)&255)*t))))<<i for i in (16,8,0))
def seq(n):return [i/n for i in range(n+1)]
def bridge(m,a,b,c,k=0,d=None,reverse=False):
 for j in range(1,len(a)):
  f=[a[j-1],a[j],b[j],b[j-1]]
  colors=c if d==None else [c,c,d,d]
  if reverse:f=f[::-1]
  m.face(f,colors,k)
def ellipse(m,fn,rings,sides=32):
 prev=None
 for vals in rings:
  u,v,c,k,*a=vals
  q=[fn(u,v,i*TAU/sides) for i in range(sides+1)]
  if prev:bridge(m,prev,q,c,k,a[0] if a else c)
  prev=q
def wheel(model,variant):
 m=model('Wheel'+str(variant))
 def pt(x,r,a):return (x,r*cos(a),r*sin(a))
 # Forty-eight angular sections, undercut bead, shoulder and inner barrel.
 ellipse(m,pt,[
  (-.105,.168,rubber,0),(-.111,.253,0x1e2123,0),(-.099,.294,rubber,0),(-.088,.312,rubber,0),
  (-.074,.322,0x2e3133,0),(-.058,.323,0x262b2e,0),(.063,.323,0x272a2e,0),(.081,.321,0x24282c,0),
  (.097,.311,0x1a1e22,0),(.106,.287,0x1d2226,0),(.111,.268,0x282c2e,0),(.115,.247,0x242629,0),
  (.112,.244,0x13171a,0),(.113,.242,0x303235,0),(.108,.213,0x191a1d,0),(.106,.198,0x22272a,0),
  (.104,.196,0x0c1114,0),(.103,.189,0x2f3438,0),(.109,.188,0x91918b,5),(.112,.185,0xb5b7b7,11),
  (.112,.18,0x8b9096,11),(.109,.177,0x50545b,11),(.089,.17,steel,11),(.052,.167,0x393b3e,5),
  (-.082,.166,0x17191c,5),(-.096,0,0x090d12,0)],48)
 # Disk, ventilation holes and a distinct five- or seven-spoke casting.
 ellipse(m,pt,[(.009,.15,0,0),(.046,.151,0x484847,5),(.048,.145,0x8a837b,5),(.049,.073,0x625c54,5),(.055,0,0x352f2c,5)],36)
 for i in range(20):
  theta=TAU*i/20
  m.face([pt(.051,.122+r,theta+dt) for r,dt in [(-.012,0),(0,.046),(.012,0),(0,-.046)]],0x2e2f31)
 n=[7,9,5][variant]
 for j in range(n):
  a=j*TAU/n
  for k in ([-1,1] if variant==2 else [0]):
   prev=None
   for r,w,b,g in [(.047,.281,.103,0),(.071,.212,.116,.03),(.102,.136,.117,.059),(.146,.111,.11,.084),(.177,.108,.092,.035)]:
    if k:w*=.59
    mid=a+g+(k*(.107+r*.53))
    q=[pt(b+dx,r,mid+ds*w) for ds,dx in [(-1,-.022),(-.89,-.003),(-.71,0),(.66,.001),(.88,-.002),(1,-.022)]]
    if prev:bridge(m,prev,q,0x98999a,11)
    prev=q
 ellipse(m,pt,[(.057,.063,0,0),(.103,.07,0x757a7a,5),(.117,.064,0xa2a6a8,11),(.119,.058,0x7e8386,11),(.116,.037,0x797c7d,11),(.125,.032,0x959799,11),(.126,.028,0x3e4347,11),(.131,.017,0x616367,11),(.135,0,0x545657,11)],32)
 for j in range(5):
  a=j*TAU/5;y=.049*cos(a);z=.049*sin(a)
  m.rod((.115,y,z),(.120,y,z),.0092,0x24272a,0,n=10)
  m.rod((.121,y,z),(.126,y,z),.0066,0x8b929a,11,n=6)
 # Inlaid shoulder bars, staggered grooves and raised sidewall text strokes.
 for j in range(62):
  a=j*TAU/62
  for s in [-1,1]:
   for x1,x2,t in [(0,.049,.058),(.054,.078,.086)]:
    m.face([pt(s*x1,.3235,a+.008),pt(s*x1,.3235,a+.029),pt(s*x2,.3235,a+t+.014),pt(s*x2,.3235,a+t)],0x0c1013)
   m.face([pt(s*.087,.321,a+.025),pt(s*.094,.318,a+.011),pt(s*.1,.308,a+.03),pt(s*.096,.314,a+.068)],0x2b2b2c)
  if j%16<11:
   for f in [.001,.024,.044,.071]:
    m.face([pt(.116,r,a+f+dt) for r,dt in [(.253,0),(.267,0),(.267,.011),(.253,.012)]],0x3b3b3b)
 m.finish()

def automobile(model,i):
 m=model('Auto%02d'%i)
 moving=i>=13
 wagon=i%4 in (0,3)
 hatch=i%4==1
 paint=paintset[i];base=mix(paint,rubber,.39);sheen=mix(paint,0xd0d7db,.24)
 # Stations of the sill. A wheel opening is an actual negative space in
 # the side sheet, with a rolled return, dark liner and a salted lip.
 wheelpath=(-1.317,1.343);cap=.045+.022*sin(3.14*i+.78*i) if not moving else 0
 roof=1.443 if wagon else 1.402 if hatch else 1.382
 front=-2.214;back=2.154 if hatch else 2.215
 wind=-1.033;tail=2.027 if wagon else 1.829 if hatch else 1.548
 start=-.467 if wagon else -.36
 end=1.577 if wagon else 1.063 if hatch else .931
 def width(z):
  k=clamp((abs(z)-1.958)/.256)
  return .883-.028*(z/2)**2-.181*k**2.62+.009*cos(z*2.67)
 def belt(z):
  return .903+.031*z-.056*clamp((-z-1.645)/.61)**2-.017*clamp((z-1.54)/.64)**2
 def side(s,z,y,offset=0):
  k=clamp((y-.146)/(belt(z)-.146))
  flared=max(0.,1.-abs(abs(z)-1.33)*1.86)**2
  mould=.02*math.exp(-((y-.532)*35)**2)
  w=width(z)-.067*(1-k)**5-.025*k**4+.009*math.sin(pi*k)+.019*flared*math.sin(pi*k)+mould
  return (s*(w+offset),y,z)
 def cap_pt(s,z):
  return side(s,z,belt(z))
 stations=[front,-2.202,-2.179,-2.148,-2.102,-2.047,-1.989,-1.919,-1.806,-1.718,-1.7,-.928,-.883,-.702,-.422,-.202,0,.207,.41,.62,.811,.916,.958,1.727,1.807,1.916,1.998,2.05,2.094,2.132,back]
 if back>2.19:stations+=[2.167,2.191,2.205]
 idx=[]
 for z in stations:
  if min(abs(z-zz) for zz in wheelpath)>.376:idx.append((z,.187))
 for zz in wheelpath:
  for a in [(-pi*.53+pi*1.06*j/30) for j in range(1,30)]:
   idx.append((zz+.369*sin(a),.314+.379*cos(a)))
  idx+=[(zz-.375,.187),(zz+.375,.187)]
 idx.sort()
 m.box(0,.205,0,1.412,.078,3.9,0x111317)
 for s in [-1,1]:
  prev=None
  for z,y in idx:
   levels=[.187,.209,.242,.291,.343,.378,.456,.493,.514,.532,.553,.572,.636,.681,.712,.742,.766,belt(z)-.012,belt(z)]
   shades=[rubber,rubber,base,paint,paint,mix(base,paint,.6),paint,paint,base,0x1a1b1c,0x3e4347,base,paint,paint,paint,paint,paint,sheen,paint]
   q=[side(s,z,max(y,l)) for l in levels]
   if prev:
    for h in range(1,len(q)):
     m.face([prev[h-1],prev[h],q[h],q[h-1]],[shades[h-1],shades[h],shades[h],shades[h-1]],11 if h not in (1,9,10) else 0)
   prev=q
  for zz in wheelpath:
   prev=None
   for j in range(33):
    a=(j/32-.5)*pi
    def u(r,extra=0,delta=0):return side(s,zz+r*sin(a),.314+(r+.012)*cos(a)+delta,extra)
    q=[u(.394,-.001),u(.385,.012),u(.374,.016),u(.365,.011),u(.354,-.032),u(.352,-.158)]
    if prev:
     for n,c in enumerate([paint,mix(sheen,ice,.65 if not moving and cos(a)>.47 else .02),base,rubber,0x070a0c]):
      m.face([prev[n],q[n],q[n+1],prev[n+1]],c,11 if n<3 else 0)
    prev=q
   m.face([(s*.681,.303+.392*cos(a),zz+.393*sin(a)) for a in [TAU*j/30 for j in range(30)]],0x0a0c10)
  # Door cutlines, chrome-framed rubber rub strips and pull-type handles.
  for k,z0 in enumerate([-.901,.166,1.044]):
   prev=None
   for n in range(28):
    t=n/27;z=z0+(.146 if k==2 else -.015)*t*t-.038*t**6
    y=.248+(belt(z)-.248)*t
    if k==2 and t<.51:continue
    q=[side(s,z+step,y,.003) for step in [-.005,.003,.006]]
    if prev:
     m.face([prev[0],q[0],q[1],prev[1]],rubber)
     m.face([prev[1],q[1],q[2],prev[2]],sheen,11)
    prev=q
  for z in [-.008,.903]:
   h=belt(z)-.123
   p=side(s,z,h,.012)
   for q in range(2):
    def ring(t,w,d):return [(p[0]+s*t,h+.031*d*math.sin(a),z+.106*w*math.cos(a)) for a in [TAU*j/22 for j in range(23)]]
    if q==0:
     a=ring(.001,1,1.08);b=ring(.007,.89,.88)
     bridge(m,a,b,base,11);m.face(b[:-1],rubber)
    else:ellipse(m,lambda a,b,t:(p[0]+s*a,h+.014*b*sin(t)+.009,z+.084*b*cos(t)),[(.008,1,base,11),(.023,.98,paint,11),(.026,.86,sheen,11),(.027,0,paint,11)],18)
  # Aerodynamic door mirrors. Fully curved shell and recessed rear glass.
  m.rod((s*.794,.939,-.803),(s*.923,.972,-.784),.047,rubber,0,n=14,r2=.027)
  ellipse(m,lambda z,r,a:(s*(.959+r*.113*cos(a)),.988+r*.064*sin(a),z+.024*cos(a)*r),
    [(-.878,0,paint,11),(-.871,.38,paint,11),(-.846,.74,paint,11),(-.822,.92,paint,11),(-.796,1,sheen,11),(-.771,1,paint,11),(-.757,.985,rubber,0),(-.75,.91,0x333438,0),(-.749,.841,rubber,0),(-.752,.795,0x304150,6),(-.746,.436,0x6c7376,6),(-.742,0,0x52606b,6)],24)
  if not moving:
   ellipse(m,lambda h,r,a:(s*(.961+r*.104*cos(a)),h+.004*cos(a),-.805+r*.058*sin(a)),[(1.028,1,ice,7),(1.05,.91,snow,7),(1.067,.61,snow,7),(1.077,0,snow,7)],16)
 # The greenhouse uses a continuous perimeter. Windscreens bulge in their
 # centres; the same mapping is used for the wipers, gaskets, snow and pillars.
 def greenhouse(t,s):
  r=t+.028*sin(t*pi)
  z=(wind+(start-wind)*r) if s<0 else tail+(end-tail)*r
  y=belt(wind if s<0 else tail)*(1-t)+roof*t+.009*sin(t*pi)
  half=abs(cap_pt(1,wind if s<0 else tail)[0])*(1-t)+.644*t+.009*sin(t*pi)
  return half,y,z
 def window(u,t,s,offset=0,frontglass=False):
  a=greenhouse(t,-1);b=greenhouse(t,1)
  if frontglass:
   w,y,z=a if s<0 else b
   k=2*u-1
   return (k*w,y+.029*(1-k*k)+offset*.66,z+s*(.063*(1-k*k)+offset))
  bow=.012*sin(pi*t)*sin(pi*u)
  x=a[0]*(1-u)+b[0]*u+bow+.025*sin(pi*u)*(1-t)
  return (s*(x+offset),a[1]*(1-u)+b[1]*u+bow*.39,a[2]+u*(b[2]-a[2]))
 for s in [-1,1]:
  for glass in [True,False]:
   pillars=([.36,.686] if wagon else [.446,.824]) if not glass else []
   us=sorted(set([0,.019,.027,.047,.055,.068,.086,.132,.24,.382,.5,.618,.76,.868,.894,.921,.945,.964,.979,1]+[x+t for x in pillars for t in [-.027,-.021,.019,.024]]))
   bottom=.061 if glass else .073
   top=.927 if glass else .90
   ts=[0,.025,.046,bottom,bottom+.016,.137,.19,.279,.45,.66,.824,top-.019,top,.953,.976,1]
   prev=None
   for t in ts:
    q=[window(u,t,s,0,glass) for u in us]
    if prev:
     for j in range(1,len(q)):
      u=(us[j-1]+us[j])*.5;v=(last+t)*.5
      perim=min(u,1-u,v,1-v)
      pillar=min([abs(u-h) for h in pillars] or [1])
      outer=perim<.021 or (u>.945 and not glass)
      pane=v>bottom and v<top and u>.047 and u<(.945 if glass else .921) and pillar>.021
      if pane:
       color=mix(0x10212d,0x53626e,v**1.7)
       kind=6
      elif outer:color,kind=paint,11
      elif perim<.033 or (v<.046 and not glass):color,kind=(0x8c9293 if not hatch else 0x24282d),11
      elif pillar<.027:color,kind=(0x1c2228 if pillar<.021 else 0x414548),0
      else:color,kind=rubber,0
      m.face([prev[j-1],prev[j],q[j],q[j-1]],color,kind,[(us[j-1],last),(us[j],last),(us[j],t),(us[j-1],t)])
    prev=q;last=t
   if glass and s>0:
    for y in [.196+.077*j for j in range(9)]:
     q=lambda t:[window(u,t,s,.004,True) for u in us if .05<u<.95]
     bridge(m,q(y),q(y+.003),0x382c24,5)
   if not moving:
    # Snow weight collects against the base of the windscreen and flows
    # into the channel. At the top only a narrow rim overhangs the glass.
    for top in [False,True]:
     prev=None
     for v in [0,.21,.58,.88,1]:
      strip=[]
      for u in seq(32 if glass else 27):
       rim=clamp((abs(2*u-1)-.578)*2.46)
       d=.59+.73*rim*rim+.125*sin(21*u+i*17)+.068*sin(u*86+i*2)
       v0=((.192 if glass else .092)+cap*.37)*d
       k=1-v*(.049+cap*.41)*d if top else v*v0
       h=(.004+(.023 if glass else .017)*sin(pi*v)+.016*(1-v))*max(.31,v0*4)
       strip.append(window(u,k,s,h,glass))
      if prev:bridge(m,prev,strip,ice if v==1 else snow,7)
      prev=strip
   if glass and s<0:
    for off in [.115,.497]:
     a=window(off,.121,s,.029,True);b=window(off+.32,.24,s,.029,True)
     m.rod(a,b,.009,rubber,0,n=8)
     m.rod(window(off-.045,.123,s,.028,True),window(off+.398,.251,s,.032,True),.013,rubber,0,n=9)
 # Crown panels. Snow accumulates in uneven raised layers, with the bottom
 # perimeter rolled under to meet the painted shoulder.
 def deck(windward,boot,style):
  upper=style==0
  prev=None;left=[];right=[]
  for v in [0,.013,.035,.069,.144,.251,.387,.49,.592,.752,.854,.932,.97,.99,1]:
   q=[]
   for u in [-1,-.991,-.975,-.941,-.88,-.757,-.61,-.488,-.321,-.18,0,.18,.321,.488,.61,.757,.88,.941,.975,.991,1]:
    z=windward+v*(boot-windward)
    edge=max(abs(u),abs(2*v-1))
    e=v if style==-1 else 1-v
    if upper:
     w=.644+.033*sin(v*pi)
     z+=.063*(1-u*u)*(2*v-1)
     y=roof+.038*(1-u*u)+.031*sin(v*pi)-.002
    else:
     w=abs(cap_pt(1,z)[0])
     if style==-1:z-=.063*(1-u*u)*e
     else:z+=.063*(1-u*u)*e
     y=belt(z)+(.027+.016*sin(v*pi))*(1-u*u)
    if not moving:
     ripples=.008*sin(z*5+u*4+i)+.005*sin(z*8+u*10+i)+.004*sin(u*14+z*18+i)+.003*sin(36*u+z*44)
     y+=(cap+.021+ripples)*(.35+.65*(1.-edge**15))
     w+=.012*(1.-edge**9)
    q.append((w*u,y,z))
   def rimrow(row):
    last=row
    for dx,dy in [(.001,.007),(-.003,.016),(-.008,.031+cap*.48)]:
     out=[(x+dx*(1 if x>0 else -1),y-dy,z) for x,y,z in row]
     bridge(m,last,out,ice if not moving else paint,7 if not moving else 11)
     last=out
   if prev:bridge(m,prev,q,paint if moving else snow,11 if moving else 7)
   if v in (0,1):rimrow(q)
   left.append(q[0]);right.append(q[-1]);prev=q
  rimrow(left);rimrow(right)
 deck(front,wind,-1);deck(start,end,0);deck(tail,back,1)
 # Rails with curved struts, collapsible antenna, brightwork and exhaust.
 if wagon:
  for s in [-1,1]:
   for j in range(16):
    fn=lambda v:(s*(.582+.019*sin(v*pi)),roof+.087+.023*sin(v*pi),start+.098+(end-start-.222)*v)
    m.rod(fn(j/16),fn((j+1)/16),.017,0x282c2f,5,n=9)
   for t in [0,.42,1]:
    x,y,z=fn(t);m.rod((x,y-.117,z-.037),(x,y+.006,z),.036,0x282b2c,0,n=10,r2=.019)
 m.rod((-.382,roof+.013,end-.156),(-.396,roof+.423,end+.071),.008,0x161a1f,5,n=6,r2=.0026)
 m.rod((-.481,.154,back-.36),(-.481,.153,back+.039),.054,0x635b54,5,n=18)
 m.rod((-.481,.153,back+.038),(-.481,.152,back+.042),.046,0x0c0d10,0,n=18)
 # Bumper covers wrap around the wings. All lenses follow the panel curvature.
 for face in [-1,1]:
  at=front if face<0 else back
  def endpt(x,y,offset=0):
   wrap=clamp((abs(x)-.51)/.33)
   z=at+face*(.004+.024*(1-(x/.86)**2)-.094*wrap**2+offset)
   return (x,y,z)
  prev=None
  heights=[.187,.209,.242,.291,.343,.378,.456,.493,.514,.532,.553,.572,.636,.681,.712,.742,.766,belt(at)-.012,belt(at)]
  colors=[rubber,base,paint,paint,paint,paint,base,rubber,0x22272a,0x3a3c3e,0x25282a,base,paint,paint,paint,paint,sheen,paint,paint]
  for j,h in enumerate(heights):
   w,_,_=side(1,at,h)
   pts=[endpt(w*x,h+.027*(1-x*x)*(j/18)**6,-.004+.016*sin((h-.173)*6.32)) for x in [(b-8)*.125 for b in range(17)]]
   pts[0]=side(-1,at,h);pts[-1]=side(1,at,h)
   if prev:bridge(m,prev,pts,colors[j-1],11 if j not in (1,8,9,10) else 0,colors[j])
   prev=pts
  def badge(x,h,w,b,r,z,c,k=0,e=.004):
   def loop(o,d):
    p=[]
    for j in range(4):
     sx=(1 if j in (0,3) else -1);sy=(1 if j<2 else -1)
     for u in range(5):
      a=j*TAU*.25+u*TAU/16
      p.append(endpt(x+sx*(w*.5-r)+cos(a)*(r-o),h+sy*(b*.5-r)+sin(a)*(r-o),d))
    return p+[p[0]]
   a=loop(0,z-.011);b0=loop(0,z);b1=loop(e,z+.004)
   bridge(m,a,b0,mix(c,rubber,.44),k);bridge(m,b0,b1,mix(c,steel,.12),k)
   m.face(b1[:-1],c,k)
  def strip(x0,x1,y0,y1,z,c,k=0,n=9):
   a=[endpt(x0+(x1-x0)*t,y0,z) for t in seq(n)]
   b=[endpt(x0+(x1-x0)*t,y1,z) for t in seq(n)]
   bridge(m,a,b,c,k)
  if face<0:
   badge(0,.665,.778,.214,.04,.039,0x818380,11)
   badge(0,.663,.756,.193,.036,.047,rubber)
   for j in range(6):
    h=.589+.029*j
    strip(-.356,.356,h,h+.009,.058,0x5f6367,11)
    strip(-.356,.356,h+.009,h+.012,.057,0x939393,11)
   for j in range(-4,5):strip(j*.068-.006,j*.068+.006,.579,.749,.054,0x242427)
   badge(0,.659,.106,.071,.034,.066,steel,11)
   badge(0,.659,.089,.054,.026,.071,0x26374a,11)
   badge(0,.299,1.043,.108,.035,.024,rubber,0)
   for h in [.27,.308,.332]:strip(-.48,.48,h,h+.006,.033,0x363b40)
  else:
   badge(0,.773,.105,.08,.03,.047,steel,11)
   badge(0,.774,.085,.061,.028,.052,base,11)
   strip(-.649,.649,.852,.858,.016,0x232426)
   badge(0,.629,.588,.173,.025,.041,0x393738,5)
   badge(0,.736,.387,.037,.012,.052,0x363739)
   for j in range(5):strip(-.753+.016*j,-.742+.016*j,.828,.85,.035,steel,11)
  for s in [-1,1]:
   if face<0:
    badge(.594*s,.668,.435,.205,.038,.04,0x121415)
    badge(.594*s,.668,.419,.187,.033,.051,steel,11)
    for u in [.471,.625]:
     # Optical cup, halogen and vertical flutes under glass.
     ellipse(m,lambda z,r,a:endpt(s*(u+.075*r*cos(a)),.668+.079*r*sin(a),z),
      [(.06,1,0,0),(.067,.87,0x4c4d50,11),(.069,.68,0x838481,11),(.071,.34,0xbebea7,11),(.075,0,0xffecd6 if moving else 0x545857,3 if moving else 11)],20)
    for j in range(33):
     x=.399+.0094*j
     c=0xffedc5 if moving else [0xa4a399,0x9e9f9d,0x888777,0x777775][j%4]
     strip(x*s,(x+.0062)*s,.591,.745,.077,c,3 if moving else 11,1)
    for y in [.611,.649,.705]:strip(.399*s,.709*s,y,y+.003,.079,0xe8e0b7 if moving else 0xb8b6a4,3 if moving else 11,6)
    for j in range(10):
     x=.724+j*.0083
     strip(x*s,(x+.0083)*s,.604,.743,.071,0xb56223 if j%2 else 0xdd8e3b,11,1)
    badge(.648*s,.309,.211,.083,.018,.041,rubber)
    badge(.646*s,.309,.185,.064,.016,.047,0x85877a,11)
   else:
    badge(.575*s,.677,.502,.222,.037,.035,rubber,0)
    for j in range(5):
     h=.588+.0223*j
     strip(s*.349,s*.796,h,h+.02,.051,0xd22716 if moving else (0x8e1817 if j%2 else 0x711014),3 if moving else 11,9)
    strip(.349*s,.453*s,.708,.768,.051,0x939793,11,5)
    for j in range(10):
     x=.463+j*.033
     strip(x*s,(x+.03)*s,.708,.768,.053,0xb34a1d if j%2 else 0x933619,11,2)
    if not moving:
     badge(s*.556,.791,.487,.025,.012,.046,ice,7)
  # Each plate has a district, registration marks and fixing holes.
  y=.439 if face<0 else .628
  badge(0,y,.557,.143,.014,.069,0x1c2023)
  left=i%4*.25+.001;top=1-(i//4)*.25-.003
  m.face([(a*face,y+b,at+face*.105) for a,b in [(-.263,-.057),(.263,-.057),(.263,.057),(-.263,.057)]],0xffffff,14,[(left,top-.244),(left+.248,top-.244),(left+.248,top),(left,top)])
 m.finish()
