"""Blender 5.3.1. Run with -- DIR [samara|gullwing|m5] . See VEHICLES.md."""
# SPDX-License-Identifier: AGPL-3.0-only
from pathlib import Path
import math,sys,os,json,bpy
from math import sin,cos,pi,sqrt
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).parent))
from prepare_models import Buffer,patch,reduce_geometry,src,out
from winter_rims import alloy

def fresh(name):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=str(src/(name+'.glb')))
 bpy.context.view_layer.update()
def buffers():return [Buffer()for _ in range(3)]
def emit(name,data):
 (out/(name+'.js')).write_text('export default '+json.dumps([b.finish() for b in data],separators=(',',':'))+'\n')
def plate(b,z,y,w=.51):
 for k,off,p in [(0,0,.012),(11,.002,0)]:
  patch(b,k,lambda u,v:((u-.5)*(w+2*p)*(1 if z>0 else -1),y+(v-.5)*(.111+2*p),z+(off if z>0 else -off)))
def box(b,k,x,y,z,w,h,d):
 for i in (-.5,.5):
  patch(b,k,lambda u,v:(x+i*w,y+(v-.5)*h,z+(u-.5)*d))
  patch(b,k,lambda u,v:(x+(u-.5)*w,y+i*h,z+(v-.5)*d))
  patch(b,k,lambda u,v:(x+(u-.5)*w,y+(v-.5)*h,z+i*d))
def oval(b,k,x,y,z,w,h,d):
 def f(u,v):
  a=u*pi*2;t=pi*(v-.5)
  return x+w*cos(t)*cos(a),y+h*sin(t),z+d*cos(t)*sin(a)
 patch(b,k,f,24,12)
def scan_profile():
 # Sample the original car in the scan's principal frame. Reject broken
 # glass, roof rack, ground, rust and scan noise before fitting clean panels.
 import numpy as np
 fresh('f79bcdf')
 ps=[]
 for o in bpy.data.objects:
  if o.type!='MESH':continue
  p=np.empty(3*len(o.data.vertices),dtype='f')
  o.data.vertices.foreach_get('co',p);m=np.array(o.matrix_world)
  ps.append(p.reshape(-1,3)@m[:3,:3].T+m[:3,3])
 ps=np.concatenate(ps)
 V=np.linalg.eigh(np.cov(ps[ps[:,2]>3,:2].T))[1]
 for i in range(2):
  if V[1-i,i]>0:V[:,i]*=-1
 x,z=(ps[:,:2]@V).T
 y=(ps[:,2]-.65)*.20
 x=abs(x+.44+.041*z)*.20
 z=-(z+.49)*.20
 cols=[]
 for a in np.linspace(-1.92,1.92,49):
  mask=(abs(z-a)<.052)&(y>.45)
  ww=np.percentile(x[mask&(y<.85)],96)
  high=np.percentile(y[mask&(x<.51)],90)
  cols.append((a,min(.823,max(.706,ww)),high))
 return cols
def samara():
 profile=scan_profile()
 b,g,r=buffers()
 def interp(a,t):
  if t<=a[0][0]:return a[0][1]
  for (x,y),(xx,yy) in zip(a,a[1:]):
   if t<=xx:return y+(yy-y)*(t-x)/(xx-x)
  return a[-1][1]
 widths=[(z,w)for z,w,y in profile];tops=[(z,y)for z,w,y in profile]
 def width(z):
  val=interp([(-1.985,.700),(-1.87,.761),(-1.53,.800),(-.83,.819),(.74,.82),(1.6,.801),(1.87,.78),(1.97,.731)],z)
  return .73*val+.27*interp(widths,z)
 def belt(z):return interp([(-1.985,.697),(-1.5,.773),(-.94,.851),(.59,.885),(1.49,.914),(1.97,.867)],z)
 def high(z):
  v=interp([(-1.985,.716),(-1.86,.75),(-.915,.893),(-.22,1.344),(-.09,1.382),(.44,1.404),(1.047,1.393),(1.234,1.368),(1.866,.949),(1.967,.887)],z)
  return v+max(-.013,min(.013,(interp(tops,z)-v)*.37))
 def shoulder(z):return width(z)-.037
 def roof(z):
  return interp([(-1.985,.65),(-.915,.734),(-.2,.631),(-.09,.608),(1.24,.607),(1.86,.707),(1.967,.691)],z)
 def skin(z,y):
  bulge=interp([(.132,-.068),(.222,-.031),(.397,-.004),(.615,.0),(.689,.003),(.775,-.009),(.86,-.03),(.93,-.043)],y)
  return width(z)+bulge
 def lower(z):
  d=min(abs(z+1.23),abs(z-1.23))
  return .298+sqrt(max(0,.348**2-d**2)) if d<.346 else .149
 def canopy(z,q):
  return roof(z)*q,high(z)-(.024+.007*cos(z))*q*q,z
 def pillar(z,t):
  return shoulder(z)*(1-t)+roof(z)*t+.011*sin(t*pi),belt(z)*(1-t)+(high(z)-.026)*t,z
 # Five-door unibody with narrow edge loops, flared arches and inset glass.
 for side in (-1,1):
  def surf(z,y):return side*skin(z,y),y,z
  def outer(u,v):
   z=-1.98+3.947*u
   return surf(z,lower(z)*(1-v)+belt(z)*v)
  patch(b,1,outer,244,12)
  for z0,z1 in [(-1.98,-.9),(-.9,-.185),(-.185,1.23),(1.23,1.967)]:
   def up(u,v):
    z=z0+(z1-z0)*u
    x,y,z=pillar(z,v)
    return side*x,y,z
   patch(b,1,up,30,7)
  for arch in (-1.23,1.23):
   for j in (0,1):
    def lip(u,v):
     t=u*pi;radius=.347+(.028*v if j else 0)
     z=arch+cos(t)*radius;y=.297+sin(t)*radius
     return side*(skin(z,y)+.013*(1-v)+(.002 if j else -.168*v)),y,z
    patch(b,1 if j else 0,lip,43,3)
  for z0,z1 in [(-.88,-.77),(-.77,.164),(.172,1.02),(1.02,1.57)]:
   def sill(u,v):
    z=z0+(z1-z0)*u;y=belt(z)-.014*v-.006
    return side*(skin(z,y)+.005),y,z
   patch(b,0,sill,10)
  for za,zb,zt,ze in [(-.833,.106,-.165,.105),(.155,1.01,.155,.946),(1.053,1.579,.99,1.164)]:
   for border in (True,False):
    def window(u,v):
     t=(.064+.867*v) if border else (.099+.80*v)
     m=.013 if not border else 0
     z=(za+(zt-za)*t)*(1-u)+(zb+(ze-zb)*t)*u+m*(1-2*u)
     x,y,_=pillar(z,t)
     return side*(x+(.004 if border else .007)),y,z
    patch(b if border else g,0 if border else 3,window,16,6)
  for z0,z1 in [(-.83,-.80),(.132,.126),(1.024,.795)]:
   def seam(u,v):
    z=z0+(z1-z0)*v+.006*u;y=belt(z0)*v+(.173 if z0<1 else .27)*(1-v)
    return side*(skin(z,y)+.003),y,z
   patch(b,0,seam,1,18)
  for z0 in (-.005,.84):
   x=width(z0)-.014;y=belt(z0)-.105
   oval(b,0,side*x,y,z0,.023,.032,.097)
   box(b,0,side*(x+.021),y+.009,z0,.022,.021,.171)
   oval(b,19,side*(x+.029),y-.006,z0+.064,.007,.01,.01)
  for z0,z1 in [(-1.975,-1.59),(-.86,.86),(1.59,1.946)]:
   patch(b,0,lambda u,v:(side*(width(z0+(z1-z0)*u)+.002),.431+.032*v,z0+(z1-z0)*u),18)
  box(b,0,side*.764,.18,0,.067,.062,1.754)
  box(b,0,side*.788,.916,-.685,.159,.05,.083)
  oval(b,0,side*.904,.973,-.687,.112,.07,.063)
  oval(b,17,side*.907,.971,-.643,.092,.055,.022)
  for i in range(3):
   patch(b,0,lambda u,v:(side*(.713-.044*v),1.01+.133*v,1.49+i*.031-.159*v+.018*u))
  for j in range(2):
   oval(b,15,side*.35,.589,.215+j*.824,.276,.37,.11)
   oval(b,0,side*.35,.983,.256+j*.824,.148,.096,.067)
 box(b,0,0,.188,0,1.37,.078,3.8)
 box(b,0,0,.769,-.684,1.44,.145,.32)
 box(b,0,0,.81,1.455,1.39,.06,.655)
 for z0,z1,k in [(-1.98,-.949,1),(-.949,-.90,0),(-.90,-.175,3),(-.175,-.133,0),(-.133,1.21,1),(1.21,1.254,0),(1.254,1.842,3),(1.842,1.967,1)]:
  patch(g if k==3 else b,k,lambda u,v:canopy(z0+(z1-z0)*v,u*2-1),20,20)
  for side in (-1,1):
   def edge(u,v):
    z=z0+(z1-z0)*u
    x,y,_=pillar(z,1)
    return side*(x+.002),y+.008-.024*v,z
   patch(b,0 if z0>-.949 else 1,edge,18)
 for side in (-1,1):
  patch(b,1,lambda u,v:(side*(.492+.034*v+.005*u),high(-1.922+v*.965)-.011+.008*sin(pi*u),-1.922+v*.965),5,16)
  patch(b,0,lambda u,v:(side*(.702+.006*u),high(-1.87+v*.915)-.025,-1.87+v*.915),2,18)
 def fascia(sign,M):
  def face(u,v):
   q=2*u-1
   return .748*q,.21+(M-.21)*v-.021*q*q,sign*(1.987-.052*q*q)
  patch(b,1,face,26,8)
  for y,h,depth in [(.236,.176,.108),(.398,.047,.108),(.424,.024,.094)]:
   for j in range(3):
    def bumper(u,v):
     q=2*u-1
     if j==0:return .769*q,y+h*v,sign*(2.033-.069*q**6+.014*sin(pi*v))
     return .769*q,y+(h if j==1 else 0),sign*(2.033-.069*q**6-v*depth)
    patch(b,0,bumper,30,4)
  for side in (-1,1):
   patch(b,0,lambda u,v:(side*(.769+.028*sin(u*pi/2)),.24+.205*v,sign*(1.966-.37*u)),15,4)
 fascia(-1,.722);fascia(1,.896)
 box(b,0,0,.565,-1.982,.721,.188,.035)
 for j in range(6):box(b,0,0,.497+j*.028,-2.004,.693,.012,.015)
 box(b,2,0,.58,-2.017,.06,.094,.008);box(b,0,0,.58,-2.023,.047,.076,.008)
 for side in (-1,1):
  def lens(z,y,x,w,h,k):
   patch(b,k,lambda u,v:(side*(x+w*u),y+v*h,z+(-1 if z>0 else 1)*(.055*(x+w*u)**2/.75**2-.005*sin(pi*u))),14,3)
  lens(-2.005,.47,.35,.386,.216,0)
  lens(-2.016,.485,.36,.276,.187,10);lens(-2.016,.486,.64,.088,.182,6)
  lens(2.011,.471,.314,.427,.207,0)
  lens(2.023,.488,.328,.394,.071,9)
  lens(2.023,.565,.328,.095,.102,10)
  lens(2.023,.565,.428,.143,.102,8)
  lens(2.023,.565,.576,.146,.102,7)
  for j in range(7):box(b,19,side*(.46+.027*j),.735,1.977-.004*j,.017,.024,.005)
  for j in range(2):box(b,0,side*(.339+.038*j),.885,-.923,.36,.011,.014)
 box(b,0,0,.69,1.998,.682,.043,.039)
 box(b,0,0,.893,1.966,1.392,.021,.029)
 box(b,0,0,.914,1.928,.044,.032,.045)
 plate(b,2.016,.59);plate(b,-2.054,.351)
 oval(b,19,-.533,.202,1.938,.039,.037,.155)
 alloy(r,patch,.295,.088,12,'steel')
 emit('samara',[b,g,r])
if __name__=='__main__' and sys.argv[-1]=='samara':samara()
def triangles(keep):
 graph=bpy.context.evaluated_depsgraph_get()
 for obj in keep:
  o=obj.evaluated_get(graph);m=o.data;M=o.matrix_world
  R=M.to_3x3().inverted_safe().transposed()
  m.calc_loop_triangles()
  points=[M@v.co for v in m.vertices]
  normals=[(R@v.normal).normalized() for v in m.vertices]
  mat=m.materials[0].name
  for tri in m.loop_triangles:
   ids=tri.vertices
   center=(points[ids[0]]+points[ids[1]]+points[ids[2]])/3
   yield obj.name,mat,center,[(points[i],normals[i]) for i in ids]
def classic(gull):
 fresh('505241c' if gull else '8ba814a')
 b,g,r=buffers();keep=[]
 for o in bpy.data.objects:
  if o.type!='MESH':continue
  mat=o.data.materials[0].name
  if mat in ('background','whitelight','tire','license_plate'):continue
  if not gull and len(o.data.polygons)>3000:reduce_geometry(o,.35)
  keep.append(o)
 def scale(p):
  x,z,y=p
  if gull:return x*1.516,(y-.4915)*1.51,(z+.906)*1.484
  return x*1.116,(y+.6466)*1.105,(z+.1532)*1.105
 for name,mat,p,tri in triangles(keep):
  x,y,z=scale(p)
  if abs(x)>1.071 or y<.032 or y>1.788 or abs(z)>2.58:continue
  if gull:
   k={'black':0,'chrome':2,'main_color':1,'mid-chrome':19,'Material.004':3,'Material.003':6,'Material':10,'Material.005':6,'Material.006':9,'Material.007':2}.get(mat,0)
   if mat not in ('main_color','black') and abs(x)>.476 and math.hypot(abs(z)-1.207,y-.344)<.334:continue
   if k==1 and y>1.07 and -.59<z<1.53 and abs(x)>.68:k=3
   if mat=='Material.004':k=3
  else:
   k={'blacktrim':0,'chrome':2,'body':1,'rough_silver':19,'headlight':10,'turnsignle':6,'tailight':9 if abs(x)<.68 else 7,'window':3}.get(mat,0)
   if (mat not in ('body','blacktrim') and abs(x)>.41 and math.hypot(abs(z)-1.4,y-.325)<.315) or (mat=='rough_silver' and y<.048):continue
  for pt,N in tri:
   (g if k==3 else b).insert(scale(pt),(N.x,N.z,N.y),k)
 if gull:
  plate(b,-2.015,.32);plate(b,2.50,.363)
  alloy(r,patch,.343,.094,12,'classic')
  for s in (-1,1):
   oval(b,0,.36*s,.82,.59,.226,.255,.121)
   oval(b,0,.36*s,.612,.33,.198,.087,.214)
  box(b,0,0,.728,-.419,1.21,.067,.196)
 else:
  plate(b,-2.176,.37);plate(b,2.427,.664)
  alloy(r,patch,.325,.098,14,'classic')
  for s in (-1,1):
   oval(b,0,s*.394,.671,.367,.237,.386,.134)
   oval(b,0,s*.394,1.027,.417,.141,.096,.097)
  box(b,0,0,.823,-.611,1.33,.115,.382)
  box(b,0,0,.852,1.325,1.312,.116,.796)
 emit('gullwing' if gull else 'w123',[b,g,r])
if __name__=='__main__' and sys.argv[-1]=='classic':
 for flag in (True,False):classic(flag)
def m5():
 fresh('b767bf3')
 b,g,r=buffers();keep=[]
 for o in bpy.data.objects:
  if o.type!='MESH':continue
  name=o.name.split('_Material')[0]
  if name.startswith(('Circle','wheel','Sphere','Plane.007','Plane.017','Cube.001')):continue
  keep.append(o)
  if len(o.data.polygons)>900:
   ratio=.39 if name=='Plane' else .095 if name.startswith(('Cylinder','Plane.020','Honey')) else .14
   reduce_geometry(o,ratio)
 for name,mat,p,tri in triangles(keep):
  name=name.split('_Material')[0]
  k={'Plane':1,'Plane.005':10,'Plane.009':3,'Plane.010':3,'Plane.011':3,'Plane.013':3,'Plane.014':9,'Plane.015':18,'Plane.016':8,'Plane.018':2,'Plane.019':2,'Plane.025':17}.get(name,0)
  if name.startswith('Cylinder.002'):k=0 if p.y>2.342 else 19
  if k==9 and .054<p.z<.078 and abs(p.x)>.58:k=7
  if k==8 and .034<p.z<.058:k=10
  if k==10 and p.y<0 and abs(p.x)>.742:k=6
  for (x,z,y),N in tri:
   (g if k==3 else b).insert((x*1.065,(y+.736)*1.054,(z+.115)*1.07),(N.x,N.z,N.y),k)
 for s in (-1,1):
  oval(b,0,s*.389,.675,.268,.256,.361,.103)
  oval(b,0,s*.389,1.012,.338,.15,.097,.097)
  oval(b,0,s*.373,.67,1.212,.302,.35,.105)
  # Two curved grilles with polished perimeter and recessed vanes.
  def grille(q,y,extra=0):
   x=.212+.19*q-.032*q*y
   return s*x,.662+.101*y,-2.337+.40*x*x+.014*y*y-extra
  def arch(q):return (max(.001,1-abs(q)**3.6))**.278
  patch(b,0,lambda u,v:grille(u*2-1,(v*2-1)*arch(u*2-1)),36,7)
  for sign in (-1,1):
   patch(b,2,lambda u,v:grille((u*2-1)*(1-.042*v),sign*arch(u*2-1)*(1-.105*v),.001+.004*sin(pi*v)),54,4)
  for i in range(-4,5):
   t=i*.197
   patch(b,19,lambda u,v:grille(t+.019*(u-.5),(v*2-1)*arch(t)*.899,.003),2,8)
 box(b,0,0,.81,-.698,1.41,.138,.311)
 box(b,0,0,.86,1.44,1.36,.138,.615)
 box(b,0,0,.222,0,1.472,.093,3.54)
 plate(b,-2.336,.447);plate(b,2.486,.76)
 alloy(r,patch,.344,.122,10,'sport')
 emit('m5',[b,g,r])
if __name__=='__main__' and sys.argv[-1]=='m5':m5()
