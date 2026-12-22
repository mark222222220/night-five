# Blender authoring and export. Run Blender -b -t 2 --factory-startup -P town.py.
# Public-domain maps: Poly Haven Concrete Wall 006. Model units are metres.
import bpy, os, math, random, gzip, json, base64, struct, sys
from pathlib import Path
from mathutils import Vector
import numpy as np
from math import sin,cos,pi
P=Path(__file__).resolve().parent
os.chdir(P)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
scene.render.engine='CYCLES'
scene.cycles.samples=16
scene.world=bpy.data.worlds.new("Северная ночь")
scene.world.color=(.012,.021,.045)
scene.world.use_nodes=True
bg=scene.world.node_tree.nodes.get('Background')
if bg:
 bg.inputs['Color'].default_value=(.006,.013,.028,1.)
 bg.inputs['Strength'].default_value=.85
src=bpy.data.collections.new("01  Библиотека деталей")
scene.collection.children.link(src)
live=bpy.data.collections.new("02  Район")
scene.collection.children.link(live)
src.hide_render=True
src.hide_viewport=True
assets={}
def img(path):
 t=bpy.data.images.load(str(P/path));t.pack();return t
granite=img('town_diff.jpg')
normal=img('town_nor_gl.jpg')
rooms=img('rooms.png')
sys.path.insert(0,str(P))
from townNormals import shade_mesh
labels=img('townLabels.jpg')
plates=img('plates.png')
normal.colorspace_settings.name='Non-Color'
def make_material(k,name):
 m=bpy.data.materials.new(name)
 m.use_nodes=True
 m["game_mode"]=k
 n=m.node_tree.nodes;l=m.node_tree.links
 bs=n.get('Principled BSDF')
 bs.inputs['Roughness'].default_value=.83
 atr=n.new('ShaderNodeAttribute');atr.attribute_name='Тон';atr.location=(-990,190)
 color=atr.outputs['Color']
 if k in [4,5]:
  rock=n.new('ShaderNodeTexImage');rock.image=granite;rock.location=(-960,-80)
  nm=n.new('ShaderNodeTexImage');nm.image=normal;nm.location=(-960,-400)
  bump=n.new('ShaderNodeNormalMap');bump.location=(-380,-450);bump.inputs['Strength'].default_value=.8 if k==4 else .29
  l.new(nm.outputs['Color'],bump.inputs['Color']);l.new(bump.outputs['Normal'],bs.inputs['Normal'])
  blend=n.new('ShaderNodeMixRGB');blend.blend_type='MULTIPLY';blend.location=(-360,110)
  sc=n.new('ShaderNodeVectorMath');sc.operation='SCALE';sc.inputs['Scale'].default_value=10;sc.location=(-590,-70)
  l.new(rock.outputs['Color'],sc.inputs[0])
  l.new(sc.outputs[0],blend.inputs[2]);l.new(color,blend.inputs[1]);blend.inputs[0].default_value=.73 if k==4 else .18
  color=blend.outputs[0]
 if k in (8,9):
  room=n.new('ShaderNodeTexImage');room.image=rooms;room.location=(-775,-90)
  tint=n.new('ShaderNodeMixRGB');tint.blend_type='MULTIPLY';tint.location=(-415,185)
  l.new(room.outputs['Color'],tint.inputs[1]);l.new(color,tint.inputs[2]);tint.inputs[0].default_value=.38 if k==8 else .97
  color=tint.outputs[0];bs.inputs['Roughness'].default_value=.17
 if k in (12,14):
  art=n.new('ShaderNodeTexImage');art.image=labels if k==12 else plates;art.location=(-480,120)
  color=art.outputs['Color']
 if k in [3,8]:
  l.new(color,bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=3 if k==3 else 1.5
 if k in [5,11]:bs.inputs['Metallic'].default_value=.52;bs.inputs['Roughness'].default_value=.34
 if k in [6,9]:bs.inputs['Roughness'].default_value=.16;bs.inputs['Metallic'].default_value=.34
 if k==11:bs.inputs['Coat Weight'].default_value=.47
 l.new(color,bs.inputs['Base Color'])
 return m
mats={i:make_material(i,t) for i,t in {0:'Пластик и резина',3:'Светильники',4:'Бетон • сколы и раковины',5:'Сталь • окисление',6:'Зимнее стекло',7:'Снег',8:'Свет в квартире',9:'Тёмные окна',11:'Автоэмаль',12:'Эмаль и объявления',14:'Номерной знак'}.items()}
def tint(v,m):
 return sum(max(0,min(255,int(((v>>i)&255)*m)))<<i for i in [0,8,16])
def cols(c):
 return tuple(((c>>i)&255) for i in [16,8,0])
class Model:
 def __init__(self,key):
  self.key=key;self.v=[];self.faces=[];self.color=[];self.uv=[];self.mat=[];self.cache={}
  self.flip=1;self.x=0;self.z=0
 def face(self,vs,col,kind=0,uv=None):
  if kind in (8,9) and uv:
   # Atlas row 4 contains two stair landings and two dark apartments.
   xc=sum(p[0] for p in vs)*.25;yc=sum(p[1] for p in vs)*.25
   stair=abs(xc)<.44
   seed=int(139*round(xc*4)+31*int(yc/2.94)+157*self.flip+151*int(self.key[-1])+col*13)
   ri=abs(seed*287017+41009)%18233
   variant=(12+int(self.key[-1])%2 if stair else ri%12) if kind==8 else (14+ri%2 if ri%5 else 8+ri%4)
   uv=[((variant%4+.046+.908*(u if self.flip>0 else 1-u))*.25,(3-variant//4+.041+.918*v)*.25) for u,v in uv]
  if isinstance(col,int):col=[col]*len(vs)
  if uv is None:
   if kind in [4,5]:
    x,y,z=vs[0];extent=[max(x[i] for x in vs)-min(x[i] for x in vs) for i in range(3)]
    axis=extent.index(min(extent))
    uv=[((x if axis!=0 else z)*.36,(y if axis!=1 else z)*.36) for x,y,z in vs]
   else:uv=[(0.,0.)]*len(vs)
  ids=[];faceuv=[]
  for (x,y,z),c,p in zip(vs,col,uv):
   pos=(x+self.x,-(self.z+z*self.flip),y)
   ky=(*pos,c,kind,*p)
   i=self.cache.get(ky)
   if i is None:
    i=len(self.v);self.cache[ky]=i
    self.v.append(pos);self.color.append(cols(c));self.uv.append(p)
   if i not in ids:ids.append(i)
  if len(ids)>=3:
   if self.flip<0:ids.reverse()
   self.faces.append(ids);self.mat.append(kind)
 def panel(self,l,t,r,b,z,c,k=0,uv=None):
  self.face([(l,t,z),(r,t,z),(r,b,z),(l,b,z)],c,k,uv)
 def cap(self,x,y,z,w,h,d,c):
  # Wind-softened edges with an undercut skirt and a shallow crown.
  # Coordinates are independent of camera distance, including the fringe.
  a=w*.5;b=d*.5
  rad=min(a*.82,b*.82,h*1.07)
  contour=[]
  steps=2 if min(w,d)<.5 else 3
  for j in range(4):
   sx=(1 if j in (0,3) else -1);sz=(1 if j<2 else -1)
   ox,oz=sx*(a-rad),sz*(b-rad)
   for i in range(steps+1):
    angle=(j+i/steps)*pi*.5
    contour.append((ox+rad*cos(angle),oz+rad*sin(angle)))
   length=(a if j%2==0 else b)-rad
   n=min(24,round(length*(6 if a+b<2.5 else 4.5)))
   for k in range(1,n):
    if j%2==0:contour.append((ox*(1-2*k/n),b*sz))
    else:contour.append((a*sx,oz*(1-2*k/n)))
  def ripple(l,t):
   return .11*sin(3.85*l+t*4.2+y*.9)+.071*sin(l*9.8-t*7.12+y*9.1)+.049*cos(25*l+t*15)
  prev=None
  for t,r,f in [(-.55,.92,.21),(-.19,1.,.33),(.22,1.022,.60),(.475,.881,.9),(.612,.466,1.03)]:
   ring=[]
   for dx,dz in contour:
    wind=ripple(x+dx,z+dz)
    inset=1.-r-wind*.14
    xx=x+dx*(1.-min(.108,h/a)*inset)
    zz=z+dz*(1.-min(.64,h/b)*inset)
    if r<.5:
     xx=x+dx*(1.-min(.41,h/a)*1.17)
     zz=z+dz*(1.-min(.79,h/b))
    yy=y+h*(t+wind*f)
    ring.append((xx,yy,zz))
   if prev:
    low=tint(c,.81 if t<.3 else .99)
    for j in range(len(ring)):
     self.face([prev[j-1],prev[j],ring[j],ring[j-1]],[low,low,c,c],7)
   prev=ring
  hub=(x,y+h*(.736+ripple(x,z)),z)
  for j in range(len(prev)):self.face([prev[j-1],prev[j],hub],c,7)
 def box(self,x,y,z,w,h,d,c,k=0,sides='fbtlrd'):
  if k==7 and 'Far' not in self.key and not self.key.startswith('Auto') and w<17 and h<.29 and d>.051:
   self.cap(x,y,z,w,h,d,c)
   return
  l=x-w/2;r=x+w/2;b=y-h/2;t=y+h/2;f=z+d/2;back=z-d/2
  a=[(l,b,f),(r,b,f),(r,t,f),(l,t,f)]
  q=[(l,b,back),(r,b,back),(r,t,back),(l,t,back)]
  if 'f' in sides:self.face(a,c,k)
  if 'b' in sides:self.face(q[::-1],tint(c,.86),k)
  for i,s in enumerate('drtl'):
   if s in sides:self.face([a[i],q[i],q[(i+1)%4],a[(i+1)%4]],tint(c,[.46,.82,1.13,.73][i]),k)
 def rod(self,a,b,r,c,k=5,n=8,r2=None):
  if 'Far' not in self.key and not self.key.startswith('Auto'):
   if r>=.72:n=max(n,36)
   elif r>=.09:n=max(n,20)
   elif r>.039:n=max(n,11)
  a=Vector(a);b=Vector(b);line=(b-a).normalized()
  u=line.orthogonal().normalized();v=line.cross(u)
  if r2 is None:r2=r
  ring=[u*cos(2*pi*i/n)+v*sin(2*pi*i/n) for i in range(n)]
  for j,p in enumerate(ring):
   q=ring[(j+1)%n]
   self.face([tuple(a+r*p),tuple(a+r*q),tuple(b+r2*q),tuple(b+r2*p)],tint(c,.89+.14*p.y+.12*p.x),k)
  self.face([tuple(p*r2+b) for p in ring],c,k)
 def finish(self):
  geo=bpy.data.meshes.new(self.key)
  geo.from_pydata(self.v,[],self.faces);geo.update()
  obj=bpy.data.objects.new(self.key,geo);src.objects.link(obj)
  available=sorted(set(self.mat))
  for k in available:geo.materials.append(mats[k])
  geo.polygons.foreach_set('material_index',np.array([available.index(i) for i in self.mat],dtype=np.int32))
  # Keep game tint/UV attached to the actual Blender model, with readable node materials.
  layer=geo.color_attributes.new('Тон','BYTE_COLOR','POINT')
  rgb=np.asarray(self.color,np.float32)/255.
  rgba=np.column_stack([rgb,np.ones(len(rgb),np.float32)])
  layer.data.foreach_set('color_srgb',rgba.ravel())
  uv=geo.uv_layers.new(name='Штукатурка')
  li=np.zeros(len(geo.loops),np.int32);geo.loops.foreach_get('vertex_index',li)
  uv.data.foreach_set('uv',np.asarray(self.uv,np.float32)[li].ravel())
  shade_mesh(geo,self.mat)
  obj['asset_key']=self.key
  assets[self.key]=obj
  print(self.key,len(geo.vertices),len(geo.polygons),flush=True)
 def label(self,x,y,z,w,h,px,py,pw,ph):
  u=(px+3)/1024;v=1-(py+ph-3)/1024;a=(px+pw-3)/1024;b=1-(py+3)/1024
  if self.flip<0:u,a=a,u
  self.panel(x-w/2,y-h/2,x+w/2,y+h/2,z,0xffffff,12,[(u,v),(a,v),(a,b),(u,b)])

frost=0xc5d0d6
concrete=0xa99982
black=0x13191f
iron=0x474842
def compressor(m,x,y):
 # Enclosed outdoor heat exchanger, intake fan, copper run and snow buildup.
 m.box(x,y,6.262,.89,.537,.433,0xb0aa96,5)
 m.box(x,y+.313,6.247,.927,.101,.471,frost,7)
 for side in [-1,1]:
  m.box(x+side*.286,y-.297,6.209,.059,.057,.531,iron,5)
  m.box(x+side*.286,y-.398,6.04,.059,.221,.065,iron,5)
 m.rod((x-.126,y,6.48),(x-.126,y,6.502),.221,0x353c3c,n=12)
 for h in [-.153,-.09,-.03,.03,.09,.153]:
  m.box(x-.126,y+h,6.507,.403,.018,.026,0x747464,5,'f')
 m.rod((x-.126,y,6.5),(x-.126,y,6.524),.051,0xa5a597,n=7)
 for h in [-.16,-.11,-.06,-.01,.04,.09]:
  m.box(x+.285,y+h,6.487,.143,.026,.026,0x585850,5,'f')
 m.box(x+.282,y+.178,6.491,.151,.061,.02,0x385169)
 m.rod((x+.39,y-.16,6.219),(x+.63,y-.23,6.063),.023,0x56554d,n=5)
 m.rod((x+.63,y-.23,6.063),(x+.833,y+.31,6.041),.023,0x56554d,n=5)

def bench(m,x):
 for s in [-1,1]:
  m.box(x+.841*s,.32,6.581,.131,.62,.57,0x695f53,4)
  m.rod((x+.841*s,.48,6.321),(x+.841*s,1.11,6.219),.035,0x48483f,n=6)
 for i in range(3):
  m.box(x,.51,6.413+i*.17,2.032,.103,.134,0x715742,5)
  m.box(x,.616,6.423+i*.17,2.053,.111,.173,frost,7)
 for i in range(2):
  m.box(x,.822+i*.157,6.243-.025*i,2.035,.132,.045,0x615345,5)
 m.box(x,1.064,6.221,2.065,.063,.121,frost,7)

def tenement(id,far):
 rng=random.Random(id*192+33);rand=rng.random
 model=Model(('FlatFar' if far else 'Flat')+str(id))
 box=model.box;face=model.face;panel=model.panel;rod=model.rod
 base=[0xa19683,0xa29c90,0xb19a7a,0x928c7f][id%4]
 # 12 m wide repeatable stairwell section, with 5 independent 2.94m floors.
 box(0,.35,0,12,.84,12.02,0x584e43,4)
 box(0,15.42,0,12,.35,12.46,0x7c7466,4)
 box(0,15.65,0,12,.18,12.54,frost,7)
 for xx in [-3.3,2.8]:
  box(xx,16.07,1,1.88,1.12,1.03,0x645c52,4)
  box(xx,16.58,1,2.03,.18,1.18,frost,7)
  if not far: 
   for j in range(4):box(xx-.61+j*.4,16.16,1.53,.3,.32,.05,0x201e1a)
 if id%2==1 and not far: 
  rod((2.74,16,0),(2.74,18.52,0),.037,iron)
  for j in range(4):rod((1.76+j*.2,18.32-j*.29,0),(3.73-j*.2,18.32-j*.29,0),.021,iron,n=5)
 for s in [1,-1]:
  model.flip=s
  if far:panel(-6,.7,6,15.27,5.815,0x231f1b,4)
  else:panel(-6,.7,6,15.27,5.69,0x262522)
  # Stairwell entrance. Frosted porch canopy, steel door, entryphone and steps.
  center=0
  box(center,1.57,6,2.82,2.85,.33,0x625a4e,4)
  box(center,1.49,6.19,1.92,2.49,.11,black,5)
  box(center,1.42,6.26,1.69,2.35,.09,[0x526160,0x524438,0x4b5348][id%3],5)
  box(center,2.83,6.52,3.28,.21,1.39,0x787066,4)
  box(center,2.98,6.55,3.33,.118,1.43,frost,7)
  box(center,2.704,6.78,.78,.102,.28,0xffcf84,3)
  if not far:
   model.label(0,2.482,6.332,.611,.205,(id%3)*340,id//3*128,340,128)
   # Cork bulletin board. Photographed maps are reserved for bare concrete.
   box(-1.717,1.65,6.253,1.21,.725,.089,0x4f5b54,5)
   model.label(-1.717,1.65,6.303,1.127,.627,0,256,1024,512)
   box(-1.717,2.069,6.303,1.29,.089,.187,0xc6cac6,7)
   model.label(.974,2.202,6.319,.621,.168,0,896,512,128)
   if id%2==0:
    bench(model,3.633)
   else:
    bench(model,-3.87)
   # Long icicles form along the canopy gutter.
   for q in range(13):
    x=1.54*sin(12.04*q+id*.7)
    rod((x,2.922,7.225),(x,2.784-.255*abs(sin(x*13+q)),7.23),.026,0xb5c0c4,7,n=4,r2=.003)
   for j in [0,1]:
    box(center,.125+j*.129,6.51-j*.131,2.89,.18,1.39-j*.26,0x8c897f,4)
    box(center,.215+j*.129,6.51-j*.131,2.90,.038,1.397-j*.26,0xbec7c9,7)
   box(center+.42,1.46,6.317,.033,2.21,.023,black)
   box(center-.07,1.98,6.316,.661,.548,.021,0x171613,5)
   panel(-.369,1.736,.229,2.221,6.342,0xcf873b,8,[(0,0),(1,0),(1,1),(0,1)])
   for u in [-.283,-.064,.152]:box(u,1.978,6.362,.023,.503,.028,0x3e3529,5)
   box(center+.29,1.33,6.364,.047,.41,.08,0xafaaa1,5)
   box(center+1.11,1.56,6.215,.205,.295,.093,0xa0a097,5)
   box(center+1.11,1.62,6.267,.14,.056,.01,0x132013)
   for j in range(3):box(center+1.11,1.54-.037*j,6.271,.118,.022,.01,0x404338)
   for j in [-1,1]:
    rod((1.32*j,2.18,6.18),(1.32*j,2.71,7),.039,iron,n=6)
    box(1.12*j,2.28,6.191,.29,.21,.026,0x18394c,5)
   # Conduit, lamp guard, hinges, fasteners and lift-up door pull.
   for y in [.641,1.311,2.037]:
    rod((-.824,y,6.338),(-.824,y+.196,6.338),.023,0x383731,n=9)
   for x in [-.324,-.108,.108,.324]:
    rod((x,2.631,6.64),(x,2.631,6.925),.012,0x4e534c,n=6)
   for sign in [-1,1]:
    rod((-.397,2.644,6.784+.144*sign),(.397,2.644,6.784+.144*sign),.011,0x383833,n=6)
   for y in [1.149,1.51]:rod((.285,y,6.302),(.285,y,6.436),.024,0x6e6a61,n=9)
   rod((.285,1.149,6.436),(.285,1.51,6.436),.019,0x979082,n=11)
   for side in [-1,1]:
    for height in [.421,2.593]:
     rod((side*1.238,height,6.16),(side*1.238,height,6.198),.026,0x413e37,n=7)
   # Corrugated drain in the canopy catch, supports and crust of snow.
   rod((-1.57,2.955,7.232),(1.57,2.955,7.232),.034,0x656663,n=11)
   for q in range(7):
    x=-1.51+q*.497
    rod((x,2.852,7.127),(x,2.932,7.26),.015,0x4d5250,n=7)
  # Cast concrete precast facades, recessed sash windows, lintel shadows.
  for floor in range(5):
   y=.601+floor*2.94
   for col in range(5):
    i=(col-2)*2.4
    if col==2 and floor==0:continue
    stair=col==2
    balcony=floor>0 and col==(1 if (id+s)%3!=0 else 3)
    lit=rand()<(.61 if stair else .165)
    glass=rng.choice([0xffba6a,0xfda15e,0xf1d595,0xede6cd,0xf1d7b0,0xf3ab68]) if lit else rng.choice([0x152336,0x25354a,0x192331,0x313942,0x374357])
    glass=tint(glass,.47+.48*rand() if lit else .92)
    frame=rng.choice([0x78736a,0x9e9b90,0x4c473e,0xb8b4ae])
    cement=tint(base,.89+.145*rand()) if not stair else 0x635f56
    w=1.232 if stair else 1.505 if col%2 else 1.736
    left=i-w/2;right=i+w/2
    l=i-1.184;r=i+1.184
    low=y+.671 if not stair else y+.003
    top=y+2.238 if not stair else y+1.544
    p=.021;z=6.005
    if far:
     panel(l,y+p,r,y+2.932,z,cement,4)
     panel(left+.061,low+.066,right-.061,top-.077,z+.029,glass,8 if lit else 9,[(0,0),(1,0),(1,1),(0,1)])
     panel(i+.134,low+.066,i+.191,top-.077,z+.043,frame)
     if balcony:
      clad=rng.choice([0x595954,0x785a43,0x6f736e,0x999180,0x475660])
      closed=rand()<.61
      box(i,y+.761,6.58,2.53,1.126,1.127,clad,5,'flrd')
      panel(i-1.26,y+1.29,i+1.26,y+1.377,7.178,frost,7)
      if closed:
       box(i,y+2.103,6.557,2.46,1.507,1.105,0x303c45,6,'lr')
       panel(i-1.203,y+1.413,i+1.203,y+2.746,7.122,tint(glass,.68),8 if lit else 9,[(0,0),(1,0),(1,1),(0,1)])
       panel(i-.039,y+1.405,i+.039,y+2.746,7.164,frame)
     continue
    panel(l,y+p,r,low,z,[tint(cement,.77),tint(cement,.77),tint(cement,.94),tint(cement,.94)],4)
    panel(l,top,r,y+2.932,z,[tint(cement,.89),tint(cement,.89),tint(cement,.99),tint(cement,.99)],4)
    panel(l,low,left,top,z,cement,4)
    panel(right,low,r,top,z,cement,4)
    j=5.90 if not far else 6.016
    if not far:
     for x in [left,right]:face([(x,low,z),(x,low,j),(x,top,j),(x,top,z)],0x5b5245,4)
     face([(left,top,z),(right,top,z),(right,top,j),(left,top,j)],0x433d32,4)
     panel(left,low,right,top,j,frame)
     box(i,low,6.037,w+.14,.104,.337,0x6f6d64,5,'flrd')
     box(i,low+.069,6.082,w+.181,.065,.323,frost,7,'ftlr')
    panel(left+.061,low+.066,right-.061,top-.077,j+.018,glass,8 if lit else 9,[(0,0),(1,0),(1,1),(0,1)])
    panel(i+.127,low+.066,i+.196,top-.077,j+.029,frame)
    panel(left+.05,top-.43,i+.17,top-.38,j+.025,frame)
    if not far and not stair:
     # Concrete panel top edge and damp drip marks below the sill.
     panel(l,y+2.895,r,y+2.93,z+.007,tint(cement,1.21))
     for v in [left,right]:panel(v-.05,low-.39,v+.05,low,z+.009,[cement,cement,tint(cement,.64),tint(cement,.64)],4)
     if lit and (col+floor+id)%3==0:
      for t in range(2):
       x=left+.183+t*.162
       rod((x,low+.042,j+.053),(x,low+.149,j+.053),.048,0x614136,n=8,r2=.069)
       for ll in range(3):
        a=ll*pi*.66
        rod((x,low+.132,j+.052),(x+.068*sin(a),low+.245+.067*sin(a),j+.058+.041*cos(a)),.018,0x2d3828,n=4,r2=.003)
    if balcony:
     clad=rng.choice([0x595954,0x785a43,0x6f736e,0x999180,0x475660])
     closed=rand()<.61
     box(i,y+.162,6.558,2.57,.199,1.132,0x73695d,4)
     box(i,y+.763,7.108,2.515,1.07,.098,clad,5)
     box(i,y+1.325,7.1,2.61,.091,.159,frost,7)
     for t in [-1,1]:
      box(i+1.21*t,y+.769,6.55,.072,1.023,1.11,clad,5)
     if not far:
      for dx in [-1.15,-.59,0,.59,1.15]:box(i+dx,y+.772,7.173,.026,1.061,.036,tint(clad,.54),5,'f')
      for dx in [-1.23,1.23]:box(i+dx,y+1.334,6.57,.092,.08,1.14,frost,7)
     if closed:
      box(i,y+2.103,7.064,2.49,1.523,.062,frame,5)
      panel(i-1.186,y+1.419,i+1.186,y+2.743,7.118,tint(glass,.68),8 if lit else 9,[(0,0),(1,0),(1,1),(0,1)])
      for dx in [-.69,0,.69]:panel(i+dx-.027,y+1.361,i+dx+.027,y+2.77,7.139,frame)
      for t in [-1,1]:
       box(i+1.206*t,y+2.04,6.563,.065,1.469,1.031,0x283645,6)
       box(i+1.238*t,y+2.061,7.092,.08,1.55,.084,frame,5)
      box(i,y+2.81,6.549,2.66,.09,1.24,frost,7)
  if not far:
   # Simple equipment, avoiding existing balcony positions.
   compressor(model,(-4.686 if id%2 else 4.614),6.526+2.94*(id%3))
   if id%2:
    compressor(model,4.614,3.54+2.94*((id+1)%2))
   for height in [3.39,3.477]:
    p=(-6,height,6.375)
    for seg in range(1,8):
     u=seg/7
     q=(12*u-6,height-.151*sin(pi*u),6.375)
     rod(p,q,.016,0x282520,n=4)
     p=q
   model.label(5.461,2.923,6.052,.514,.128,512,896,512,128)
  # Drain pipes with collars, elbows, utility risers and a gas branch.
  if not far:
   x=5.90
   rod((x,.68,6.121),(x,15.39,6.121),.095,0x656560,n=9)
   for f in range(6):rod((x,.66+f*2.87,6.12),(x,.74+f*2.87,6.12),.111,0x87867d,n=8)
   rod((x,.69,6.12),(x,.37,6.53),.108,0x4e4b43,n=9)
   rod((-6,3.14,6.091),(6,3.14,6.091),.037,0x827452,n=6)
   for r in [-4.6,-3.15,2.92,4.77]:box(r,.42,6.05,.571,.303,.088,0x363534,5)
 model.finish()

def endcap():
 m=Model('Gable')
 m.box(0,7.61,0,.114,15.39,11.95,0x584e47,4)
 for s in [-1,1]:
  for j in range(5):
   for i in range(5):
    m.box(s*.063,2.06+j*2.94,(i-2)*2.4,.029,2.897,2.361,tint(concrete,.87+.12*sin(7*j+3*i)),4)
 m.finish()

def lantern(cold=False):
 m=Model('Sodium' if not cold else 'Mercury')
 rod=m.rod;box=m.box;face=m.face
 rod((0,-.1,0),(0,1.34,0),.165,0x51483c,k=4,n=12,r2=.137)
 rod((0,1.34,0),(0,6.38,0),.118,0x7c776e,k=4,n=12,r2=.086)
 for y in [.07,.51,1.281,1.423,5.69,6.17]:
  r=.178 if y<1.31 else .128 if y<2 else .104
  rod((0,y,0),(0,y+.066,0),r,0x4c4a44,n=12)
 rod((0,1.39,0),(0,1.61,0),.129,0xc8bfa7,n=12)
 # Utility access door and lid.
 box(0,.84,.147,.145,.463,.036,0x68635a,5)
 for v in [.657,1.021]:rod((0,v,.139),(0,v,.179),.017,0x282b2a,n=6)
 # Curved tubular arm and brace.
 prev=(0,5.91,0)
 for n in range(1,10):
  t=n/9
  p=(1.71*t*t,5.91+1.335*(1-(1-t)**2),0)
  rod(prev,p,.051,0x575750,n=8)
  if n>4:rod((prev[0],prev[1]+.039,0),(p[0],p[1]+.039,0),.024,frost,7,n=5)
  prev=p
 rod((0,5.743,0),(1.34,7.214,0),.025,0x575448,n=6)
 rod((0,6.332,0),(.93,7.156,0),.021,0x575448,n=6)
 # Stamped oval aluminium housing, reflector and curved diffuser.
 p=[]
 for h,w,d,c,k in [(7.38,.31,.143,frost,7),(7.33,.465,.224,frost,7),(7.211,.531,.255,0x76756f,5),(7.159,.543,.26,0x383b39,5),(7.125,.461,.209,0xa19c8e,5),(7.018,.348,.153,0xffce80 if not cold else 0xbbddfa,3),(6.99,.136,.056,0xffe9c8 if not cold else 0xe1f3ff,3)]:
  q=[(1.95+w*cos(i*pi/18),h,d*sin(i*pi/18)) for i in range(36)]
  if p:
   for j in range(len(q)):face([p[j-1],p[j],q[j],q[j-1]],c,k)
  else:face(q,c,k)
  p=q
 face(p,c,k)
 m.finish()

def cables():
 m=Model('Catenary')
 for y,sep,radius,drop in [(6.189,0,.026,1.055),(6.071,.073,.017,.914),(5.921,-.066,.014,.893)]:
  prev=(0,y,sep)
  for j in range(1,34):
   t=j/33
   pt=(20*t,y-drop*(4*t*(1.-t)),sep+.16*sin(pi*t))
   m.rod(prev,pt,radius,0x22242a,0,n=5)
   prev=pt
  for t in [.049,.182,.864,.958]:
   h=y-drop*(4*t*(1.-t))
   m.rod((20*t-.061,h,sep+.16*sin(pi*t)),(20*t+.061,h-.008,sep+.16*sin(pi*t)),radius*1.62,0x414348,5,n=6)
 m.finish()
def low_lamp(cold):
 m=Model('MercuryFar' if cold else 'SodiumFar')
 m.rod((0,-.1,0),(0,6.38,0),.162,0x706d65,k=4,n=6,r2=.088)
 m.rod((0,6.11,0),(.621,6.902,0),.053,0x5e5952,n=5)
 m.rod((.621,6.902,0),(1.769,7.226,0),.053,0x5e5952,n=5)
 m.box(1.941,7.253,0,.931,.219,.395,0x787775,5)
 m.box(1.941,7.06,0,.785,.16,.329,0xdaedfc if cold else 0xffde91,3)
 m.finish()

def low_garage(id):
 m=Model('GarageFar'+str(id))
 m.box(0,1.318,0,3.42,2.656,5.322,0x787167,4)
 m.box(0,2.766,.09,3.44,.229,5.70,frost,7)
 m.panel(-1.514,.118,1.514,2.245,2.764,[0x804937,0x566663,0x5b626b,0x76685c][id%4],5)
 m.panel(-.053,.118,.053,2.245,2.798,iron)
 m.finish()

def garage(id):
 m=Model('Garage'+str(id))
 box=m.box;rod=m.rod
 paint=[0x804937,0x566663,0x5b626b,0x76685c][id%4]
 box(0,1.318,0,3.42,2.656,5.322,0x787167,4)
 box(0,2.663,.09,3.44,.131,5.665,0x3c3832,5)
 box(0,2.801,.092,3.44,.182,5.71,frost,7)
 box(0,1.141,2.667,3.2,2.362,.12,0x312e29,5)
 for s in [-1,1]:
  box(.762*s,1.149,2.739,1.488,2.239,.075,paint,5)
  for v in [.13,1.143,2.195]:box(.76*s,v,2.798,1.435,.052,.044,tint(paint,.55),5)
  for u in [.085,.76,1.443]:box(u*s,1.142,2.793,.035,2.13,.031,tint(paint,.73),5)
  for y in [.4,1.948]:
   rod((1.502*s,y,2.825),(1.502*s,y+.197,2.825),.042,0x292621,n=7)
   box(1.376*s,y+.097,2.826,.241,.111,.022,0x4e4236,5)
  for y in [0,.065,.13,.195]:box(1.143*s,1.766+y,2.813,.362,.025,.038,0x282720)
 box(.007,1.061,2.877,.227,.081,.057,0x443932,5)
 box(.043,.984,2.907,.088,.113,.057,0x717063,5)
 box(1.042,2.461,2.684,.31,.232,.054,0x293039)
 m.label(1.042,2.461,2.72,.294,.20,id*78,798,78,68)
 # Ageing steel cladding, drip edge, icicles.
 for j in range(8):
  x=1.32*sin(j*8+id*3)
  rod((x,2.797,2.926),(x,2.65-.112*sin(j),2.932),.023,0xc1c9c8,7,n=5,r2=.003)
 m.finish()

def span():
 m=Model('Bridge')
 box=m.box;rod=m.rod
 box(0,6.66,0,64,.458,13,0x736e66,4)
 for i in range(-5,6):
  box(0,6.126,i*1.144,64,.641,.314,0x6a6661,4)
  box(0,5.81,i*1.144,64,.18,.554,0x82786b,4)
 for j in [-23,-9,9,23]:
  for pos in [-4,2.4]:
   # Tapered octagonal pier with expansion joint.
   rod((j,-.1,pos),(j,4.224,pos),.919,0x818078,k=4,n=10,r2=.805)
   rod((j,4.041,pos),(j,5.051,pos),.805,0x6c685e,k=4,n=10,r2=1.36)
   box(j,5.27,pos,2.663,.433,3.102,0x6f695c,4)
   box(j,.278,pos,2.09,.632,2.158,0x706e62,4)
   box(j,.583,pos,2.09,.051,2.158,frost,7)
   for y in [.73,.91,1.44]:
    rod((j,y,pos),(j,y+.102,pos),.929,0x9b9587 if y!=.91 else 0x625b51,k=4,n=10)
   if abs(j)<10:
    box(j*.72,5.55,pos,1.633,.169,.44,0x46423d,5)
    box(j*.72,5.444,pos,1.49,.079,.31,0xffc278,3)
    for side in [-1,1]:rod((j*.72+.63*side,5.58,pos),(j*.72+.63*side,6.13,pos),.029,iron,n=6)
  box(j,5.567,0,2.87,.391,12.546,0x706a5e,4)
 for s in [-1,1]:
  z=6.21*s
  box(0,7.127,z,64,.58,.37,0x84796d,4)
  box(0,7.391,z,64,.111,.411,frost,7)
  for y in [7.691,8.15,8.346]:
   rod((-32,y,z),(32,y,z),.041,0x5f655f,n=6)
  rod((-32,8.374,z),(32,8.374,z),.037,frost,7,n=6)
  for j in range(-31,32):
   box(j,7.865,z,.063,.962,.079,0x5b5854,5)
  for j in [-22,-8,8,22]:
   rod((j,.231,z),(j,6.796,z),.121,0x655849,n=9)
   for y in [.271,2.472,4.682]:rod((j,y,z),(j,y+.134,z),.147,0x423e3a,n=8)
 m.finish()
def car(i,array):
 model=Model('Auto%02dFar'%i)
 a=np.asarray(array,np.float32).reshape(-1,4,9)
 for quad in a:
  height=quad[:,1].mean()
  col=[sum(int(round(c[j+3]*255))<<(16-8*j) for j in range(3)) for c in quad]
  mode=int(quad[0,8])
  if mode==0:
   if height>.829 and quad[0,5]>.47 and i<13:mode=7
   elif height>.922 and height<1.401 and quad[0,5]>quad[0,3]*1.11:mode=6
   elif height>.187 and height<.945 and np.max(quad[:,3:6])>.11:mode=11
  model.face([tuple(x[:3]) for x in quad],col,mode)
 # Actual raised rails, radio antenna, steel exhaust, wheels and lens masks.
 wag=i%4 in [3,0]
 if wag:
  for sign in [1,-1]:
   model.rod((.583*sign,1.564,-.409),(.583*sign,1.558,1.609),.024,0x25292b,n=7)
   for z in [-.34,.659,1.56]:model.box(sign*.582,1.502,z,.042,.132,.132,0x212127,5)
 model.rod((-.491,1.41,.791),(-.491,1.802,1.031),.009,0x242628,n=5,r2=.004)
 model.rod((-.45,.197,1.76),(-.45,.186,2.227),.059,0x434440,n=9)
 model.rod((-.45,.186,2.228),(-.45,.186,2.231),.048,0x090b0d,n=9)
 for s in [-1,1]:
  for z in [-1.317,1.343]:
   model.rod((.911*s,.309,z),(.932*s,.309,z),.059,0x41484d,n=10)
   for j in range(5):
    ang=2*pi*j/5
    zi=z+.075*cos(ang);yi=.309+.075*sin(ang)
    model.rod((.906*s,yi,zi),(.918*s,yi,zi),.012,0x969690,n=5)
   for j in range(20):
    aa=2*pi*j/20
    model.face([(.909*s,.309+r*cos(aa+a),z+r*sin(aa+a)) for r,a in [(.264,0),(.273,.035),(.282,.043),(.268,-.012)]],0x343942)
  model.box(s*.84,.739,-1.894,.079,.048,.15,0xb87838,5)
  if i<13:
   for j in range(6):
    a=.389+j*.054
    model.face([(s*x,y,-2.228+(x-.37)*.126) for x,y in [(a,.593),(a+.009,.594),(a+.009,.729),(a,.728)]],0x605e55,6)
 model.finish()
def export():
 # The same exporter is usable on the saved .blend after mesh edits.
 ns={'__file__':str(P/'townExport.py')}
 exec(compile((P/'townExport.py').read_text(),ns['__file__'],'exec'),ns)
def place(name,x,z,angle=0,width=1):
 origin=assets[name]
 obj=origin.copy()
 live.objects.link(obj)
 obj.location=(x,-z,0);obj.rotation_euler.z=-angle;obj.scale.x=width
 if name.startswith('Auto') and not name.endswith('Far'):
  for s in [-1,1]:
   for z in [-1.317,1.343]:
    tyre=assets['Wheel'+str(int(name[4:])%3)].copy()
    live.objects.link(tyre);tyre.parent=obj
    tyre.location=(s*.756,-z,.311);tyre.scale.x=s
def floor_preview():
 # Standalone lookdev surface. The game streams its own real terrain separately.
 geo=bpy.data.meshes.new('Черновая плоскость')
 geo.from_pydata([(-330,-266,0),(330,-266,0),(330,380,0),(-330,380,0)],[],[(0,1,2,3)])
 obj=bpy.data.objects.new('Снег для предпросмотра',geo)
 live.objects.link(obj)
 m=bpy.data.materials.new('Снег • предпросмотр')
 m.use_nodes=True
 n=m.node_tree.nodes;links=m.node_tree.links
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=245
 noise.inputs['Detail'].default_value=6;noise.location=(-760,-40)
 mixing=n.new('ShaderNodeMixRGB');mixing.inputs[1].default_value=(.235,.265,.341,1)
 mixing.inputs[2].default_value=(.83,.83,.94,1);mixing.location=(-470,150)
 links.new(noise.outputs['Fac'],mixing.inputs[0])
 bs=n.get('Principled BSDF');bs.inputs['Roughness'].default_value=.72
 links.new(mixing.outputs[0],bs.inputs['Base Color'])
 nrm=n.new('ShaderNodeBump');nrm.inputs['Strength'].default_value=.37
 nrm.inputs['Distance'].default_value=.164;nrm.location=(-330,-168)
 links.new(noise.outputs['Fac'],nrm.inputs['Height']);links.new(nrm.outputs['Normal'],bs.inputs['Normal'])
 geo.materials.append(m)

def layout():
 floor_preview()
 data=P/'townInstances.json'
 if data.exists():
  for item in json.loads(data.read_text()):place(*item)
 else:
  for i,name in enumerate(assets):
   if 'Far' not in name:place(name,(i%4)*18,(i//4)*18)
 sun=bpy.data.lights.new('Луна','SUN');sun.energy=.57;sun.angle=.191;sun.color=(.41,.62,1.)
 emitter=bpy.data.objects.new('Луна',sun);live.objects.link(emitter);emitter.rotation_euler=(.14,-.53,.5)
 for obj in list(live.objects):
  if obj.get('asset_key') not in ('Mercury','Sodium'):continue
  if obj.location.length>148:continue
  bulb=bpy.data.lights.new('Фонарь','POINT');bulb.energy=376;bulb.shadow_soft_size=.35
  bulb.color=(.51,.72,1) if obj.get('asset_key')=='Mercury' else (1,.57,.22)
  lamp=bpy.data.objects.new('Улица',bulb);live.objects.link(lamp)
  lamp.location=(obj.location.x+1.95*cos(obj.rotation_euler.z),obj.location.y+1.95*sin(obj.rotation_euler.z),6.918)
  # Pool of light at each operational door.
 for obj in list(live.objects):
  if not obj.get('asset_key','').startswith('Flat') or obj.location.length>130:continue
  for d in [-1,1]:
   bulb=bpy.data.lights.new('Козырёк','POINT');bulb.energy=24;bulb.color=(1,.65,.36);bulb.shadow_soft_size=.36
   lamp=bpy.data.objects.new('Подъезд',bulb);live.objects.link(lamp)
   yaw=obj.rotation_euler.z
   lamp.location=(obj.location.x+6.76*d*sin(yaw),obj.location.y-6.76*d*cos(yaw),2.52)
 camera=bpy.data.cameras.new('Взгляд из машины');camera.lens=21
 cam=bpy.data.objects.new('Камера',camera);live.objects.link(cam)
 cam.location=(0,-105,1.32);cam.rotation_euler=(pi/2-.04,0,0);scene.camera=cam
 scene.render.resolution_x=1440;scene.render.resolution_y=900;scene.render.resolution_percentage=100
 for area in bpy.context.screen.areas:
  if area.type=='VIEW_3D':
   area.spaces.active.region_3d.view_perspective='CAMERA'
   area.spaces.active.overlay.show_overlays=False
   area.spaces.active.shading.color_type='VERTEX'
 obj=next(x for x in live.objects if x.get('asset_key')=='Flat0')
 bpy.context.view_layer.objects.active=obj
for i in range(6):
 tenement(i,False);tenement(i,True)
for i in range(13):
 garage(i);low_garage(i)
endcap();span();cables();lantern();lantern(True);low_lamp(False);low_lamp(True)
from automobiles import automobile,wheel
for i in range(3):wheel(Model,i)
for i,array in enumerate(json.loads((P/'townCars.json').read_text())):
 car(i,array);automobile(Model,i)
export()
layout()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(P/'town.blend'),compress=True)
