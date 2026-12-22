# Blender 5: spruce and birch asset nursery, moving wiper mechanism, sheet
# metal, road patches, reflectors and signs. One mesh per detachable part.
import bpy, math, random, array, struct, zlib, json, base64, os, sys
from mathutils import Vector,Matrix
from math import sin,cos,pi,exp
from pathlib import Path
os.chdir(str(Path(__file__).resolve().parent))
from random import uniform as U,random as R
random.seed(420708)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
V=Vector
materials=[]
for i,(n,col,rough,metal) in enumerate([
 ('Pine • heartwood',0x574135,.83,0),('Needles • shadow',0x213429,.78,0),('Needles • tips',0x395143,.68,0),('Windward snow',0xededec,.93,0),('Birch • bark',0x979287,.68,0),('Twigs',0x413630,.69,0),('Powder • blue shade',0xbac8da,.95,0),('Galvanised steel',0x787976,.41,.78),('Enamel • white',0xe3e2d7,.28,.05),('Vulcanised rubber',0x121316,.84,0),('Reflector',0xf4512b,.26,.25),('Arctic blue',0x203449,.22,.85),('Enamel • sign',0x1c477a,.32,.3),('Anodised steel',0x2d3034,.36,.47),('Clip',0x47494c,.25,.6),('Glass',0x445567,.06,.1)]):
 m=bpy.data.materials.new(n);m.use_nodes=True
 col=tuple((((col>>n)&255)/255.)**2.2 for n in (16,8,0))+(1.,)
 m.diffuse_color=col;node=m.node_tree.nodes.get('Principled BSDF')
 node.inputs['Base Color'].default_value=col;node.inputs['Roughness'].default_value=rough;node.inputs['Metallic'].default_value=metal
 materials.append(m)
def maps(m,key):
 nt=m.node_tree;n=nt.nodes.get('Principled BSDF')
 for i,s in enumerate(['Diffuse','nor_gl','arm']):
  p='earth/'+key+'_'+s+'.jpg'
  im=bpy.data.images.load(os.path.abspath(p),check_existing=True);im.pack()
  if i>0:im.colorspace_settings.name='Non-Color'
  t=nt.nodes.new('ShaderNodeTexImage');t.image=im;t.location=(-700,300-315*i)
  if i==0:nt.links.new(t.outputs[0],n.inputs['Base Color'])
  elif i==1:
   cv=nt.nodes.new('ShaderNodeNormalMap');cv.location=(-370,-60)
   nt.links.new(t.outputs[0],cv.inputs[1]);nt.links.new(cv.outputs[0],n.inputs['Normal'])
  else:
   sep=nt.nodes.new('ShaderNodeSeparateColor');sep.location=(-370,-360)
   nt.links.new(t.outputs[0],sep.inputs[0]);nt.links.new(sep.outputs[1],n.inputs['Roughness'])
maps(materials[0],'pine_bark');maps(materials[3],'snow_02')
tree=materials[4].node_tree
for i,b in enumerate(['diffuse','normal']):
 photo=bpy.data.images.load(os.path.abspath('surface/birch_bark_'+b+'_2k.jpg'));photo.pack()
 image=tree.nodes.new('ShaderNodeTexImage');image.image=photo;image.location=(-750,230-470*i)
 if i==0:tree.links.new(image.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
 else:
  photo.colorspace_settings.name='Non-Color'
  normal=tree.nodes.new('ShaderNodeNormalMap');normal.location=(-390,-100)
  normal.inputs['Strength'].default_value=.59
  tree.links.new(image.outputs['Color'],normal.inputs['Color']);tree.links.new(normal.outputs['Normal'],tree.nodes.get('Principled BSDF').inputs['Normal'])
m=bpy.data.materials.new('Spruce tips • rendered from branch.blend')
m.use_nodes=True;nt=m.node_tree;n=nt.nodes.get('Principled BSDF')
image=bpy.data.images.load(os.path.abspath('branch.png'));image.pack()
t=nt.nodes.new('ShaderNodeTexImage');t.image=image;t.location=(-460,250)
nt.links.new(t.outputs[0],n.inputs['Base Color']);nt.links.new(t.outputs[1],n.inputs['Alpha'])
materials.append(m)
pts=[];pol=[];mids=[];tex=[]
out=bytearray();meta={}
def vertex(p,u=0,v=0):
 pts.append(tuple(p));tex.append((u,v));return len(pts)-1
def face(indices,m):
 pol.append(indices);mids.append(m)
def pipe(points,radii,sides,m,sky=False,squash=1,rough=0):
 last=[];dist=0
 for i,p in enumerate(points):
  if i:dist+=(p-points[i-1]).length
  d=(points[min(i+1,len(points)-1)]-points[max(0,i-1)]).normalized()
  tangent=d.cross(V((0,0,1)) if abs(d.z)<.96 else V((0,1,0))).normalized()
  up=tangent.cross(d).normalized()
  if i and tangent.dot(old)<0:tangent=-tangent;up=-up
  old=tangent
  ring=[]
  for k in range(sides):
   th=2*pi*k/sides
   pos=p+(tangent*cos(th)+up*(squash*sin(th)))*radii[i]*(1+rough*U(-1,1))
   ring.append(vertex(pos,k/sides,dist*.66))
  if i:
   for k in range(sides):
    j=(k+1)%sides
    norm=sin(2*pi*(k+.5)/sides)
    face((last[k],ring[k],ring[j],last[j]),3 if sky and norm>.25 else m)
  last=ring
 return last
def save(name,loc,bevel=0,smooth=True):
 global out
 me=bpy.data.meshes.new(name);me.from_pydata(pts,[],pol);me.update()
 obj=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(obj)
 for mat in materials:me.materials.append(mat)
 me.polygons.foreach_set('material_index',mids)
 me.polygons.foreach_set('use_smooth',[smooth]*len(pol))
 l=me.uv_layers.new(name='UVMap')
 l.data.foreach_set('uv',[coord for lo in me.loops for coord in tex[lo.vertex_index]])
 if bevel:
  bpy.context.view_layer.objects.active=obj
  mod=obj.modifiers.new('Rolled edge','BEVEL');mod.width=bevel;mod.segments=3;mod.use_clamp_overlap=True
  mod.harden_normals=True
  bpy.ops.object.modifier_apply(modifier=mod.name)
  me=obj.data
 obj.location=loc
 me.calc_loop_triangles()
 # Absolute coordinates in local space, Y up for WebGL. Per-corner split where the finish changes.
 vv=bytearray();ind=array.array('I');remap={}
 for t in me.loop_triangles:
  for i in t.vertices:
   key=i,t.material_index
   if key not in remap:
    remap[key]=len(remap)
    vert=me.vertices[i];x,y,z=vert.co;a,b,c=vert.normal
    vv.extend(struct.pack('<fffhhhH',x,z,-y,int(a*32767),int(c*32767),int(-b*32767),t.material_index if t.material_index!=16 else int(32+tex[i][0]*100+round(tex[i][1]*100)*101)))
   ind.append(remap[key])
 meta[name]=[len(out),len(remap),len(ind)]
 out+=vv;out+=ind.tobytes()
 print(name,len(remap),len(ind)//3,flush=True)
 pts.clear();pol.clear();mids.clear();tex.clear()
 return obj
Z=V((0,0,1))
def spruce(level,variant):
 seed=20250+variant
 random.seed(seed)
 trunk=[V((.04*sin(i*.32),.065*cos(i*.55),i*.6)) for i in range(21)]
 pipe(trunk,[.217*(1-i/21)**1.28+.012 for i in range(21)],(11,7,4)[level],0)
 # Twigs converge at the crown. Keep the same crown silhouette at each detail level.
 for i in range(20):
  z=1.12+i*.528
  count=8
  for j in range(count):
   random.seed(90039+540*variant+i*9+j)
   a=j*2*pi/count+2.39*i+U(-.36,.36)
   D=V((cos(a),sin(a),0));S=V((-sin(a),cos(a),0))
   base=V((.04*sin(z*.53),.065*cos(z*.91),z+U(-.34,.34)))
   length=((12-z)/11)**.76*U(1.67,3.48)*[1,.84,1.13][variant]+.18
   droop=U(.072,.393)-.268*(z/12)**2
   bend=U(-.154,.154)
   def pos(k):return base+length*(D*k+S*(bend*k*k)-Z*(sin(2.9*k)*.135+droop*k))
   r=.078+.099*length
   if level==0:
    pipe([pos(t) for t in (0,.24,.6,.84,1)],[.061,.039,.024,.012,.003],5,0)
   # Model each radial branch as compound bent plumes with a separate snow texture.
   for k in range((13,6,2)[level]):
    side=1 if k%2 else -1
    t=(k+.075)/(13,6,2)[level]*.905
    origin=pos(t)
    w=r*U(1.29,2.06)*(1.-t*.51)
    vec=(D*U(.65,1.08)+side*S*U(.73,1.27)-Z*U(.35,.97))*w
    vec+=D*length*[.089,.183,.425][level]
    edge=origin+vec
    middle=origin+.52*vec+Z*(U(.018,.135)*length**.5)
    sw=(vec.cross(Z).normalized()*.88+Z*U(-.66,.66)).normalized()
    spread=sw*w*[.86,1.03,1.25][level]
    ncol=(3,2,1)[level];nrow=(3,2,1)[level]
    last=[]
    for j0 in range(nrow+1):
     b=j0/nrow; m=(1-b)**2*origin+2*b*(1-b)*middle+b*b*edge
     row=[]
     for j1 in range(ncol+1):
      a=j1/ncol;f=2*a-1
      point=m+spread*f-Z*(w*.15*f*f)
      row.append(vertex(point,a,b))
     for u in range(ncol):
      if last:face([last[u],last[u+1],row[u+1],row[u]],16)
     last=row
 save('Spruce'+str(variant)+'L'+str(level),(variant*7,level*8,0))
def twig(points,radii,sides,material,rough=0.,flat=1.):
 # Parallel-transported section frames prevent sharp twists at vertical runs.
 last=None;norm=None;distance=0.
 for i,p in enumerate(points):
  if i:distance+=(p-points[i-1]).length
  tangent=(points[min(i+1,len(points)-1)]-points[max(i-1,0)]).normalized()
  if norm is None:
   norm=(tangent.cross(Z) if abs(tangent.z)<.97 else tangent.orthogonal()).normalized()
  norm=(norm-tangent*tangent.dot(norm)).normalized()
  binorm=tangent.cross(norm)
  q=[]
  for j in range(sides+1):
   a=2*pi*j/sides
   ripples=1.+rough*(sin(3*a+distance*2.31)*.75+sin(7*a-distance*4.8)*.25)
   v=p+(norm*cos(a)+binorm*(flat*sin(a)))*radii[i]*ripples
   q.append(vertex(v,j/sides,distance*.92))
  if last:
   for j in range(sides):face([last[j],last[j+1],q[j+1],q[j]],material)
  last=q
def row(points,t):
 u=max(0,min(.999999,t))*(len(points)-1);j=int(u)
 return points[j].lerp(points[j+1],u-j)
def detail(points,stride):
 return points[:-1:stride]+[points[-1]]
def burden(path,r,level,strength=1.):
 # Bulges on the upward side of a branch, tapering at both broken ends.
 if len(path)<3:return
 n=len(path)-1
 rr=[strength*(r+.009)*(.76-.52*j/n)*(.93+.13*sin(j*2.7))*(.08 if j in (0,n) else 1.) for j in range(n+1)]
 twig([a+Z*(r*(.847-.673*j/n)+.002) for j,a in enumerate(path)],rr,6 if level==0 else 4,3,.19,.766)

def birch(level,v):
 rng=random.Random(9981+v*411)
 R=rng.uniform
 # Generate skeletons from seeds that do not depend on mesh resolution.
 height=(10.05,9.48)[v]
 main=[V((.052*sin(j*.74)+.009*j,.042*cos(j*.5)-(.024 if v else -.014)*j,height*j/21)) for j in range(22)]
 t=detail(main,(1,2,3)[level])
 twig(t,[.215*(1-j/(len(t)-1))**1.154+.014 for j in range(len(t))],(18,10,7)[level],4,.085)
 for j in range(19):
  theta=2.398*j+R(-.48,.48);f=.225+.734*(j/19)
  D=V((cos(theta),sin(theta),0));S=V((-D.y,D.x,0))
  h=row(main,f)
  length=R(2.32,3.91)*(1.-.61*f)
  startAngle=R(.19,.86)+.27*f
  r=.032+length*.017
  pts=[h]
  for k in range(1,11):
   a=startAngle+.025*k+R(-.284,.284)
   pts.append(pts[-1]+(D*cos(a)+S*R(-.28,.28)+Z*sin(a))*(length*.1))
  path=detail(pts,(1,2,4)[level])
  twig(path,[r*(1-k/(len(path)-1))**1.38+.004 for k in range(len(path))],(9,6,4)[level],4 if r>.065 else 5,.067)
  if level<2 and j%5!=2:burden(path,r,level,1.04)
  for k in range(8):
   rnd=random.Random(317+v*187+127*j+k*6979);u=rnd.uniform
   origin=row(pts,.195+.777*(k+u(.08,.91))/8)
   dv=(D*u(.32,.89)+S*((1 if k%2 else -1)*u(.53,1.13))+Z*u(.02,1.02)).normalized()
   sec=[origin]
   L=length*u(.21,.58);rw=.015+.009*(1-k/8)
   for b in range(6):
    dv=(dv+V((u(-.22,.22),u(-.23,.23),u(-.17,.019)))).normalized()
    sec.append(sec[-1]+dv*(L/6))
   if level==2 and k%3!=1:continue
   path=detail(sec,(1,3,6)[level])
   twig(path,[rw*(1-t/(len(path)-1))**1.6+.0019 for t in range(len(path))],(5,4,3)[level],5)
   if not level and k%3:burden(path,rw,level,1.15)
   if level==2 or (level==1 and k%2):continue
   for b in range(3 if level==0 else 1):
    origin=row(sec,u(.32,.66)+.16*b)
    direction=(dv*.62+D*u(-.36,.74)+S*u(-.84,.82)+Z*u(-.66,.25)).normalized()
    small=[origin];l=u(.233,.82)
    for i in range(4):
     direction=(direction+V((u(-.211,.211),u(-.25,.25),u(-.56,-.137)))).normalized()
     small.append(small[-1]+direction*l*.25)
    w=detail(small,1 if level==0 else 2)
    twig(w,[.0052*(1.-i/len(w))+.00072 for i in range(len(w))],3,5)
    if level==0 and b==1:
     for j1 in (1,3):
      a=small[j1];b1=a+direction*.122+S*u(-.138,.179)+Z*u(-.069,.137)
      twig([a,b1,b1+Z*u(-.162,-.051)+D*.073],[.0032,.0018,.00034],3,5)
 save('Birch'+str(v)+'L'+str(level),(v*8+25,level*8,0))

def thicket(level,v):
 rng=random.Random(1448+v*257)
 R=rng.uniform
 # Roadside elder, hips and grass. Snow falls into local forks.
 for i in range(22):
  a=i*2.412+R(-.27,.27);D=V((cos(a),sin(a),0));S=V((-D.y,D.x,0))
  h=R(.61,1.64)*(.98 if v else 1.08);reach=R(.27,1.29)
  base=D*R(.021,.34)
  pts=[base+D*(reach*(t/6)**1.47)+Z*h*(t/6)+S*R(-.052,.052) for t in range(7)]
  if level==2 and i%2:continue
  path=detail(pts,(1,2,3)[level])
  twig(path,[.025*(1.-k/len(path))+.001 for k in range(len(path))],(6,4,3)[level],5,.04)
  if level==0:burden(pts,.016,0,1.25)
  if level==2:continue
  for j in range(5 if level==0 else 2):
   r=random.Random(626+387*i+4187*v+755*j).uniform
   origin=row(pts,.31+.129*j+r(-.03,.035));p=[origin]
   d=S*(r(.22,.52)*(1 if j%2 else -1))+D*r(.036,.35)+Z*r(.057,.426)
   for k in range(1,5):
    p.append(origin+d*(k/4)+Z*.043*sin(k*1.15)+S*r(-.028,.028))
   twig(p if level==0 else p[::2],[.012,.008,.006,.003,.001] if level==0 else [.012,.005,.001],3,5)
   if level==0 and j%2:burden(p,.018,0,r(.92,2.65))
   if level==0 and v and j==2:
    for off in range(3):
     h0=p[-2]+D*r(-.026,.026)+S*r(-.026,.026)
     twig([h0+Z*t for t in [-.014,0,.013]],[.005,.012,.004],5,10)
 save('Thicket'+str(v)+'L'+str(level),(v*4+35,level*8,0))
for level in range(3):
 for i in range(3):spruce(level,i)
 for i in range(2):birch(level,i);thicket(level,i)
def cube(center,dims,m,angle=0):
 a=len(pts)
 for i in range(8):
  v=V([dims[j]*(.5 if (i>>j)&1 else -.5) for j in range(3)])
  vertex(Matrix.Rotation(angle,3,'Y')@v+V(center))
 for f in [(0,4,6,2),(1,3,7,5),(0,1,5,4),(2,6,7,3),(0,2,3,1),(4,5,7,6)]:
  face([i+a for i in f],m)
def cyl(x,y,z,r,h,m,sides=16):
 v=pipe([V((x,y,z-h*.5)),V((x,y,z+h*.5))],[r,r],sides,m)
 face(v[::-1],m)
cyl(0,0,1.64,.062,3.28,7)
cyl(0,0,.55,.105,1.1,9)
for z in [.77,.92]:cyl(0,0,z,.109,.063,8)
cube((0,-.081,2.69),(3.23,.08,1.51),7)
cube((0,-.128,2.69),(3.199,.039,1.478),8)
cube((0,-.08,3.45),(3.26,.17,.039),3)
for z in (2.25,3.16):cube((0,.056,z),(2.81,.075,.06),7)
save('Wayfinding',(0,-4,0),.018)
cyl(0,0,.44,.078,.88,8,12)
cyl(0,0,.71,.080,.187,9,12)
for d in (-1,1):cube((0,d*.080,.71),(.078,.013,.092),10 if d==1 else 8)
cyl(0,0,.888,.082,.023,3)
save('Marker',(2,-4,0),.005)
def wiper(l,r,id):
 def rod(x,y,x2,y2,z,w,d,m):
  cube(((x+x2)/2,-z,(y+y2)/2),(math.hypot(y2-y,x2-x),d,w),m,-math.atan2(y2-y,x2-x))
 y=.027;mid=(l+r)/2
 rod(l,y,r,y,-.003,.006,.006,9);rod(l,y+.004,r,y+.004,-.006,.002,.006,13)
 for sign in [-1,1]:
  f=mid+sign*.131
  rod(mid,y+.019,f,y+.010,-.010,.007,.006,13)
  for side in (-1,1):rod(f+side*.077,y+.003,f,y+.010,-.008,.004,.004,13)
  rod(mid,y+.022,f,y+.013,-.010,.0015,.006,14)
  cyl(f,.01,.036,.004,.005,9,10)
 rod(0,0,.104,.011,-.015,.019,.017,13)
 rod(.09,.011,mid,y+.010,-.016,.012,.009,9)
 rod(.09,.017,mid,y+.016,-.016,.0018,.009,14)
 rod(mid-.025,y+.013,mid+.019,y+.013,-.015,.022,.014,13)
 save('Blade'+str(id),(id*1.0,-6,0),.0007)
wiper(.061,.551,0);wiper(.072,.546,1)
def patch(key,n,a,b,m,fn,loc):
 for j in range(n+1):
  for i in range(n+1):
   x=(i/n-.5)*a;y=(j/n-.5)*b
   k=vertex(fn(x,y,j/n),i/n,j/n)
   if i and j:face([k-n-2,k-n-1,k,k-1],m)
 return save(key,loc)
for i in range(3):
 def panel(x,y,t):
  if i==1:return (.335+x,-1.82+3.7*t,-.756+abs(x)*.20)
  ridge=exp(-((abs(x)-.466)**2)*2800)*.012
  return (.335+x*(1-.03*t),1.014+1.38*t if i==0 else -1.555-1.38*t,(-.33 if i==0 else -.32)-.066*t+.024*(1-x*x)+ridge)
 patch('Panel'+str(i),78,1.76,3.7 if i==1 else 1.38,11,panel,(5,-6,1))
patch('Glass',4,1.5,math.hypot(.37,.39),15,lambda x,y,t:(x,0,y),(5.33,-5,1.1))
# The renderer reuses the edge vertices at each LOD. The turned-down rim
# closes the thin gap where a neighbouring patch has coarser tessellation.
def snowPatch(key,dim,n,pos):
 for j in range(n+1):
  for i in range(n+1):
   k=vertex(((i/n-.5)*dim,(j/n-.5)*dim,0),i/n,j/n)
   if i and j:face([k-n-2,k-n-1,k,k-1],3)
 for edge in ([i for i in range(n+1)],[i*(n+1)+n for i in range(n+1)],
              [n*(n+1)+i for i in reversed(range(n+1))],[i*(n+1) for i in reversed(range(n+1))]):
  rim=[]
  for i,k in enumerate(edge):
   p=pts[k]
   rim.append(vertex((p[0],p[1],-.43)))
   if i:face((edge[i-1],rim[i-1],rim[i],edge[i]),3)
 save(key,pos)
for i,n in enumerate([80,40]):
 snowPatch('Road'+str(i),20,n,(13+i*22,-22,0))
for i,n in enumerate([16,48,96]):
 snowPatch('Drift'+str(i),4,n,(10+i*5,-8,0))
for obj in bpy.context.scene.objects:obj.select_set(False)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('winter.blend'),compress=True)
Path('winterdata.js').write_text('export const parts='+json.dumps(meta)+',payload="'+base64.b64encode(zlib.compress(out,9)).decode()+'"\n')

Path('frond.js').write_text('export const branch="data:image/png;base64,'+base64.b64encode(Path("branch.png").read_bytes()).decode()+'"')
