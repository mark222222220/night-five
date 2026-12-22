import bpy,os,random,math
from pathlib import Path
from mathutils import Vector as V
from math import cos,sin,pi
from random import uniform as U, random as R
os.chdir(str(Path(__file__).resolve().parent))
random.seed(4466)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.world=bpy.data.worlds.new('Soft skylight')
scene.world.color=(.47,.55,.65)
mats=[]
for i,c in enumerate([(.064,.042,.031),(.011,.030,.015),(.037,.065,.027),(.086,.124,.041),(.94,.94,.94),(.68,.75,.84)]):
 m=bpy.data.materials.new(['Stem','Needle','Shoot','Tip','Cap','Frost'][i]);m.use_nodes=True;m.diffuse_color=(*c,1);m.node_tree.nodes.get("Principled BSDF").inputs[0].default_value=(*c,1)
 mats.append(m)
v=[];f=[];ids=[]
def face(a,b,c,m):
 k=len(v);v.extend((tuple(a),tuple(b),tuple(c)));f.append((k,k+1,k+2));ids.append(m)
def stem(a,b,r,m=0):
 d=b-a;d.normalize();side=V((-d.y,d.x,0)).normalized();up=d.cross(side).normalized()
 for i in range(5):
  p=side*cos(i*pi*.4)+up*sin(i*pi*.4)
  q=side*cos((i+1)*pi*.4)+up*sin((i+1)*pi*.4)
  face(a+p*r,a+q*r,b+p*r*.69,m);face(a+q*r,b+q*r*.69,b+p*r*.69,m)
def needles(a,b,rad):
 stem(a,b,rad*.12)
 d=b-a;side=V((-d.y,d.x,0)).normalized();up=d.normalized().cross(side).normalized()
 for i in range(96):
  t=R();p=a+d*t
  th=U(0,2*pi)
  n=side*cos(th)+up*sin(th)
  w=(side*sin(th)-up*cos(th))*.0019
  tip=p+rad*(n*U(.32,1.22)+d.normalized()*U(.44,1.4))
  face(p-w,p+w,tip,random.choice((1,1,2,2,2,3)))
def puff(pos,r):
 x,y,z=pos
 rows=[]
 for j in range(6):
  row=[]
  for i in range(10):
   a=i*.2*pi;el=(j/5-.5)*pi
   v1=U(.95,1.053)
   row.append(V((x+r*cos(el)*cos(a)*v1,y+r*cos(el)*sin(a)*v1,z+.55*r*sin(el)*v1)))
  if j:
   prev=rows[-1]
   for i in range(10):
    face(row[i-1],prev[i-1],prev[i],4);face(prev[i],row[i],row[i-1],4)
  rows.append(row)
a=V((0,-.48,.01));end=V((0,.39,.037));stem(a,end,.012)
for j in range(25):
 side=1 if j%2 else -1
 t=j/25.
 length=(1-t)**.58*U(.28,.405)+.042
 p=a.lerp(end,t)
 m=p+V((side*length*.86,length*.65,U(-.02,.04)))
 stem(p,m,.006)
 for k in range(9):
  s=p.lerp(m,k*.109)
  q=s+V((side*U(.012,.082),U(.051,.129)*(.62+t*.38),U(-.04,.05)))
  needles(s,q,U(.023,.036))
  if R()<.39:
   pp=q.lerp(s,.65);pp.z+=.022
   puff(pp,U(.016,.041))
 if t<.92:
  for k in range(3):
   s=p.lerp(m,U(.02,.57));s.z+=.033;puff(s,U(.027,.049))
for j in range(15):puff(a.lerp(end,U(.06,.94))+V((0,0,.038)),U(.031,.060))
me=bpy.data.meshes.new('Frozen shoot');me.from_pydata(v,[],f);me.update()
o=bpy.data.objects.new('Spruce bough',me);scene.collection.objects.link(o)
for m in mats:me.materials.append(m)
me.polygons.foreach_set('material_index',ids)
import bmesh
bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=0.00001)
for face in bm.faces:face.smooth=True
bm.to_mesh(me);bm.free();me.update()
bpy.ops.object.camera_add(location=(0,0,3))
scene.camera=bpy.context.object;scene.camera.data.type='ORTHO';scene.camera.data.ortho_scale=1.15
bpy.ops.object.light_add(type='SUN',location=(1,-3,5),rotation=(.52,.24,.4))
bpy.context.object.data.energy=2.1;bpy.context.object.data.angle=.42
scene.render.engine='CYCLES';scene.cycles.samples=4;scene.cycles.use_denoising=True;scene.cycles.max_bounces=1
scene.view_settings.view_transform='Standard'
scene.render.film_transparent=True;scene.render.resolution_x=1024;scene.render.resolution_y=1024;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
scene.render.filepath=os.path.abspath('branch.png')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('branch.blend'),compress=True)
bpy.ops.render.render(write_still=True)
