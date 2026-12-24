# SPDX-License-Identifier: AGPL-3.0-only
"""Blender pipeline for 4.3. See VEHICLES.md for original files and attribution."""
import sys,json,base64,math,bpy
from pathlib import Path
from mathutils import Vector
from math import sin,cos,pi,hypot
sys.path.insert(0,str(Path(__file__).parent))
from collection import fresh,buffers,emit,plate,box,oval,triangles
from prepare_models import Buffer,patch,src,out,reduce_geometry

def atlas():
 # Keep the original UVs and the source paint, glass seals, cabin and tyres.
 # Pack normal XY and surface roughness into a second three-channel texture.
 import numpy as np
 def read(index):
  data=np.empty(1024*1024*4,dtype=np.float32)
  bpy.data.images['Image_'+str(index)].pixels.foreach_get(data)
  return data.reshape((1024,1024,4))
 sources=[0,3,9,12]
 results=[]
 for aux in (False,True):
  grid=np.ones((2048,2048,4),dtype=np.float32)
  for tile,index in enumerate(sources):
   block=grid[tile//2*1024:(tile//2+1)*1024,tile%2*1024:(tile%2+1)*1024]
   if aux:
    block[:,:,:2]=read(index+2)[:,:,:2]
    block[:,:,2]=read(index+1)[:,:,1]
   else:block[:,:,:3]=read(index)[:,:,:3]
  img=bpy.data.images.new('carAtlas',width=2048,height=2048,alpha=False,float_buffer=True)
  img.colorspace_settings.name='Non-Color' if aux else 'Linear Rec.709'
  img.pixels.foreach_set(grid.ravel())
  img.file_format='WEBP'
  target=src/('niva-surface.webp' if aux else 'niva-color.webp')
  img.filepath_raw=str(target)
  scene=bpy.context.scene
  scene.render.image_settings.file_format='WEBP'
  scene.render.image_settings.quality=93
  scene.view_settings.view_transform='Raw' if aux else 'Standard'
  img.save_render(str(target),scene=scene)
  results.append('data:image/webp;base64,'+base64.b64encode(target.read_bytes()).decode())
  bpy.data.images.remove(img)
 return results

def niva():
 fresh('f6f344b')
 b,g,r=buffers();keep=[]
 objects=[o for o in bpy.data.objects if o.type=='MESH']
 base=next(o.matrix_world.copy() for o in objects if o.name.startswith('schutzbleche_'))
 door=next(o.matrix_world.copy() for o in objects if o.name.startswith('schutzbleche.001'))
 # The author's showcase has the right door, bonnet and hatch open.
 close=base@door.inverted()
 for obj in objects:
  name=obj.name;mat=obj.data.materials[0].name
  if name.startswith(('Cube.047','Circle.002','tire.002')):continue
  if mat=='Material.003' and not name.startswith(('NurbsPath.017','Cube.021','Cube.042')):continue
  if name.startswith(('karosse_motorhaube','karosse_kofferraum','gummi_r','metall_r')) or ('ckscheibe' in name and not name.startswith('karosse') and obj.matrix_world.translation.y>140):
   obj.matrix_world=base
  elif obj.matrix_world.translation.x>44 and (obj.matrix_world.translation.y>30 or name.startswith('au')):
   obj.matrix_world=close@obj.matrix_world
  if len(obj.data.polygons)>4000:reduce_geometry(obj,.055 if name.startswith('design_') else .61 if name.startswith('karosse') else .34)
  keep.append(obj)
 bpy.context.view_layer.update()
 graph=bpy.context.evaluated_depsgraph_get()
 for obj in keep:
  o=obj.evaluated_get(graph);m=o.data;M=o.matrix_world
  R=M.to_3x3().inverted_safe().transposed()
  name=obj.name;mat=m.materials[0].name
  rolling=name.startswith(('tire_','Circle.003'))
  tile={'Material.001':2,'Material.005':1,'Material.006':3}.get(mat,0)
  k=1 if mat=='Material.001' else 0
  if mat in ('Material.003','Material.004'):k=15
  if mat=='Material.007' or name.startswith('r') and 'scheibe_' in name and 'halter' not in name:k=3
  if name.startswith(('metall','design_','bumper','t��rgriff')):k=19
  if name.startswith('scheinwerfer'):k=10
  if name.startswith('blinker'):k=6
  if rolling:k=16 if 'tire' in name else 19
  m.calc_loop_triangles()
  pts=[M@v.co for v in m.vertices]
  uv=m.uv_layers.active.data if m.uv_layers.active else None
  for tri in m.loop_triangles:
   avg=sum((pts[i]for i in tri.vertices),Vector())/3
   if rolling and avg.x<0:continue
   if name.startswith('schlussleuchten_licht') or name.startswith('schlussleuchten_lights'):k=7 if abs(avg.x)>54 else 9
   for i,j in zip(tri.vertices,tri.loops):
    x,z,y=pts[i];n=(R@m.corner_normals[j].vector).normalized()
    u,v=uv[j].uv if uv else (.5,.5)
    tex=((min(.9999,max(.0001,u))+tile%2)*.5,(min(.9999,max(.0001,v))+tile//2)*.5)
    p=((x-82)*.009,(y-36.966)*.00935,(z+136.143)*.00935) if rolling else (x*.009,(y+.85)*.00935,(z+12.012)*.00886)
    (r if rolling else g if k==3 else b).insert(p,(n.x,n.z,n.y),k,tex)
 box(b,0,0,.33,.13,1.32,.161,3.349)
 for side in (-1,1):
  for z0 in (-1.1,1.1):
   patch(b,0,lambda u,v:(side*(.42+.32*v),.34+.401*sin(pi*u),z0+.401*cos(pi*u)),32,3)
 # Ribbed headlights and brightwork sit in front of the grille apertures.
 for side in (-1,1):
  for j in range(2):
   def head(u,v):
    a=2*pi*u;d=.067+.01*v if j else .069*v
    return side*(.586+d*cos(a)),.772+d*sin(a),-1.687+(.011*v if not j else .002*sin(pi*v))
   patch(b,2 if j else 10,head,40,6)
  box(b,0,side*.398,.702,1.891,.323,.119,.022)
  for kind,x,w in ((9,.411,.12),(7,.509,.071),(10,.298,.092)):
   patch(b,kind,lambda u,v:(side*(x+(u-.5)*w),.661+.084*v,1.906+.003*sin(u*pi)),8,3)
 box(b,0,0,.787,-1.682,.057,.086,.016)
 box(b,19,0,.787,-1.693,.031,.048,.008)
 plate(b,1.908,.806);plate(b,-1.774,.531)
 data=[buf.finish() for buf in (b,g,r)]
 data[0].extend(atlas())
 (out/'niva.js').write_text('export default '+json.dumps(data,separators=(',',':'))+'\n')

def monoblock():
 fresh('512e16a')
 r=Buffer();keep=[o for o in bpy.data.objects if o.type=='MESH']
 for obj in keep:reduce_geometry(obj,.24 if 'Rubber' in obj.name else .12)
 for name,mat,p,tri in triangles(keep):
  k=16 if 'Rubber' in name else 19
  for (x,y,z),n in tri:
   # Reduce the show rim to road diameter, keeping the tyre contact patch.
   scale=.00284 if k==19 else .00338-.00054*max(0,min(1,(103.26-hypot(x,z))/17.))
   r.insert((-y*.003,x*scale,z*scale),(-n.y,n.x,n.z),k)
 # Polished centre and flush lug cover.
 for i in range(3):
  a=i*2*pi/3
  patch(r,2,lambda u,v:(.122,.049*u*cos(a)+(.5-v)*.008*(1-u)*sin(a),.049*u*sin(a)+(.5-v)*.008*(1-u)*cos(a)))
 patch(r,2,lambda u,v:(.122,(.048+.004*v)*cos(u*2*pi),(.048+.004*v)*sin(u*2*pi)),40)
 p=out/'w140.js';data=json.loads(p.read_text()[15:]);data[2]=r.finish()
 p.write_text('export default '+json.dumps(data,separators=(',',':'))+'\n')

if __name__=='__main__' and sys.argv[-1]=='niva':niva()
if __name__=='__main__' and sys.argv[-1]=='amg':monoblock()
def kopeika():
 fresh('f0c9577')
 b,g,r=buffers();keep=[]
 for obj in bpy.data.objects:
  if obj.type!='MESH':continue
  name=obj.name
  # The source contains four duplicate wheel assemblies plus the master.
  if name.startswith(('Plane','Wheel','Under Car')):continue
  keep.append(obj)
  # Recompute the silhouette only where the source subdivision is excessive.
  ratio=.072 if name.startswith(('Body','Door_car','Hood_','Trunk_','Front_')) else .025 if name.startswith(('Bumper','Rims')) else .2 if name.startswith('Tires') else .088
  if len(obj.data.polygons)>4000:reduce_geometry(obj,ratio)
 for name,mat,p,tri in triangles(keep):
  rolling=name.startswith(('Rims','Tires'))
  kind={'car_paint':1,'Windows':3,'Chrome':2,'Rubber':0,'Blinkers':6,'Stop':9,'Rims_Outer':19}.get(mat,0)
  if name.startswith('Headlight Glass'):kind=10
  if name.startswith('Tires'):kind=16
  if name.startswith('Mirror_'):kind=17
  if name.startswith('BackLights Glass') and abs(p.x)>.645:kind=7
  if name.startswith('Blinker Front.001'):kind=10
  if name.startswith('Wipers'):kind=0 if p.z>.27 else 19
  target=r if rolling else g if kind==3 else b
  for (x,z,y),n in tri:
   point=(x*.706,y*.861,z*.861) if rolling else (x*.825,(y+.818)*.894,(z+.263)*.821)
   target.insert(point,(n.x,n.z,n.y),kind)
 # A dark inner arch and floor shield the road behind the body shell.
 box(b,0,0,.284,.19,1.19,.058,3.32)
 for sign in (-1,1):
  for z0 in (-1.212,1.212):
   patch(b,0,lambda u,v:(sign*(.39+v*.345),.29+.347*sin(u*pi),z0+.346*cos(u*pi)),44,3)
  for z in (.12,.96):
   oval(b,15,.337*sign,.567,z,.284,.135,.32)
   oval(b,15,.337*sign,.82,z+.21,.255,.331,.115)
  # Separate upper side window seals and B pillar.
  patch(b,0,lambda u,v:(sign*(.712-.107*v),.961+.39*v,.108+.047*u-.055*v),2,8)
 box(b,0,0,.857,-.639,1.38,.098,.341)
 box(b,0,0,.815,1.278,1.22,.046,.446)
 patch(b,0,lambda u,v:(.32+.177*cos(u*2*pi)*(.93+.07*v),.949+.177*sin(u*2*pi)*(.93+.07*v),-.431-.035*sin(u*2*pi)),40,3)
 plate(b,2.218,.582);plate(b,-1.862,.348)
 for side in (-1,1):
  oval(b,0,side*.73,.932,-.72,.037,.026,.027)
 patch(b,19,lambda u,v:(-.49+.031*cos(2*pi*u),.269+.031*sin(2*pi*u),1.726+.522*v),26,2)
 patch(b,0,lambda u,v:(-.49+.026*v*cos(2*pi*u),.269+.026*v*sin(2*pi*u),2.2485),26,2)
 emit('vaz',[b,g,r])
if __name__=='__main__' and sys.argv[-1]=='vaz':kopeika()
