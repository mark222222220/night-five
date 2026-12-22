"""Convert Myedsu's downloaded E34 and Lexyc16 BBS LM wheels for Night Five.
Sources and CC BY 4.0 attribution in Модель BMW.md. Run from this directory
with Blender in background mode. The game uses +Y up, -Z forward, metres.
"""
import base64, json, os, struct, math
from math import cos,sin,pi
from pathlib import Path
import bpy
from mathutils import Matrix, Vector
src=Path('BMW-E34.glb')
raw=src.read_bytes()
size=struct.unpack_from('<I',raw,12)[0]
glb=json.loads(raw[20:20+size])
assert glb['asset']['extras']['author'].startswith('Myedsu')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(src.resolve()),merge_vertices=False,import_shading='NORMALS')
scene=bpy.context.scene
scene.name='E34 · Myedsu × Lexyc16 · Ночная пятёрка'
credit=bpy.data.texts.new('CC BY 4.0')
credfile=Path('Модель BMW.md')
credit.write(credfile.read_text() if credfile.exists() else str(glb['asset']['extras'])+'\nBBS LM by Lexyc16 · https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010')
def embedded(i):
 item=glb['images'][glb['textures'][i]['source']]
 view=glb['bufferViews'][item['bufferView']]
 start=28+size+view.get('byteOffset',0)
 return 'data:'+item['mimeType']+';base64,'+base64.b64encode(raw[start:start+view['byteLength']]).decode()
Path('e34Maps.js').write_text('export const maps='+json.dumps([embedded(i) for i in [0,1,2,3,5]])+'\n')
# Keep the rest pose in the .blend. Each wheel turns on its own spindle.
original=[o for o in scene.objects if o.type=='MESH']
assert len(original)==52
def flat(o):
 transform=o.matrix_world.copy()
 o.parent=None
 o.matrix_world=transform
for o in original:flat(o)
for o in list(scene.objects):
 if o.type=='EMPTY':bpy.data.objects.remove(o,do_unlink=True)
bpy.context.view_layer.update()
for m in bpy.data.materials:
 if m.name=='body_paint':
  m.diffuse_color=(.089,.108,.135,1)
  for n in m.node_tree.nodes:
   if n.type=='BSDF_PRINCIPLED':
    n.inputs['Base Color'].default_value=m.diffuse_color
    n.inputs['Metallic'].default_value=.83
    n.inputs['Roughness'].default_value=.246
    n.inputs['Coat Weight'].default_value=.95
    n.inputs['Coat Roughness'].default_value=.102
# FL/FR/RL/RR text in the source is mirrored on a few parts. Use wheel
# centres from the actual mesh transforms to identify the steering axles.
def shift(x,y,z):return Matrix.Translation(Vector((x,y,z)))
def scale(x,y,z):return Matrix.Diagonal((x,y,z,1.))
def group(o):
 if o.name.startswith('wheel '):return 2
 if o.name.startswith('brake '):return 3
 if o.data.materials[0].name=='material':return 1
 return 0
mounts={}
for side in [-1,1]:
 for front in [True,False]:
  axis='F' if front else 'R'
  anchor=bpy.data.objects.new('Knuckle '+axis+('L' if side<0 else 'R'),None)
  anchor.empty_display_size=.125;scene.collection.objects.link(anchor)
  anchor.location=(side*(.745 if front else .748),1.346 if front else -1.414,.320)
  mounts[side,front]=anchor
bpy.context.view_layer.update()
for o in original:
 i=group(o);mw=o.matrix_world.copy()
 if i in (0,1):
  o.matrix_world=shift(0,-.047,.003)@scale(1,.98555,1)@mw
 else:
  x,y,h=mw.translation;side=1 if x>0 else -1
  o.parent=mounts[side,y>0]
  # Undo the show car's static wheel tilt before applying animated camber.
  o.matrix_basis=scale(.824,.977,.977)@Matrix.Rotation(.109*side if i==2 else .0,4,'Y')@shift(0,0,.001)@mw.to_3x3().to_4x4()
 if '�' in o.name:
  o.name='Plate • '+o.data.materials[0].name;o.data.name=o.name
bpy.context.view_layer.update()
# Winter driver, visible through the original tinted glazing.
xyz=[];faces=[];materials=[];uv=[];S=(-1,1);B=0;C=1
def seq(n,a,b):return [a+(b-a)*i/n for i in range(n+1)]
def vtx(p):
 x,y,z,*q=p;xyz.append((x,-z,y));uv.append(q or (0,0));return len(xyz)-1
def face(q,m):
 q=list(dict.fromkeys(q))
 if len(q)>2:faces.append(q);materials.append(m)
def poly(p,m):face([vtx(q) for q in p],m)
def grid(lines,m,closed=False,cap=False):
 last=None
 for i,line in enumerate(lines):
  pts=[vtx(p) for p in line]
  if last!=None:
   for j in range(0 if closed else 1,len(pts)):
    face([last[j-1],last[j],pts[j],pts[j-1]],m[i-1] if type(m)==list else m)
  elif cap:face(pts[::-1],m if type(m)==int else m[0])
  last=pts
 if cap:face(pts,m if type(m)==int else m[-1])
def tube(p,r,m,n=6,loop=False):
 p=[Vector(x) for x in p];u=None;lines=[]
 for i,o in enumerate(p):
  d=(p[(i+1)%len(p) if loop else min(i+1,len(p)-1)]-p[i-1 if loop else max(i-1,0)]).normalized()
  if not u:u=d.orthogonal()
  u=(u-d*u.dot(d)).normalized();v=d.cross(u)
  lines.append([o+(u*cos(t)+v*sin(t))*r for t in seq(n,0,2*pi)[:-1]])
 if loop:lines.append(lines[0])
 grid(lines,m,True)
# Driver in a winter coat, knit cap and gloves, seen only through tinted glass.
def padded(lines,m):
 grid([[(-.368+rx*cos(a),y,z+rz*sin(a)) for a in seq(20,0,2*pi)[:-1]] for y,rx,rz,z in lines],m,True,True)
padded([(.52,.198,.127,.056),(.819,.228,.151,.078),(.92,.239,.14,.075),(.974,.198,.112,.082),(1.004,.135,.117,.075),(1.024,.087,.095,.082)],C)
padded([(.971,.073,.072,.076),(1.048,.072,.072,.081),(1.088,.083,.086,.075)],B)
padded([(1.04,.037,.048,.03),(1.084,.072,.095,.042),(1.138,.085,.109,.055),(1.18,.089,.111,.056),(1.208,.081,.099,.063)],C)
padded([(1.128,.087,.103,.071),(1.151,.096,.123,.064),(1.17,.094,.121,.064),(1.19,.095,.117,.063),(1.222,.087,.105,.065),(1.251,.065,.09,.067),(1.269,.039,.043,.071),(1.273,.004,.004,.071)],B)
for s in S:
 tube([(-.368+s*x,y,z) for x,y,z in [(.139,.912,.071),(.198,.87,.036),(.236,.773,-.012),(.22,.758,-.061),(.193,.796,-.148)]],.055,C,10)
 tube([(-.368+s*x,y,z) for x,y,z in [(.192,.799,-.148),(.179,.821,-.185),(.164,.865,-.206),(.153,.883,-.205)]],.035,B,9)
tube([(-.558,.969,.065),(-.481,.931,-.013),(-.369,.843,-.083),(-.23,.663,-.082)],.018,B)
cab=bpy.data.meshes.new('Driver · winter clothing')
cab.from_pydata(xyz,[],faces)
for n in ['Driver hat','Driver coat']:
 m=bpy.data.materials.new(n);m.diffuse_color=(.022,.025,.033,1);cab.materials.append(m)
for poly,mid in zip(cab.polygons,materials):poly.material_index=mid;poly.use_smooth=True
driver=bpy.data.objects.new(cab.name,cab);scene.collection.objects.link(driver)
bpy.context.view_layer.update()
# Leave the original model and its UV seams intact. The browser shares
# one buffer for four rims and a second one for the independent brakes.
class Pass:
 def __init__(self):
  self.v={};self.tri=[]
 def put(self,pos,n,k,colour,u,v):
  def sn(x):return round(max(-1,min(1,x))*127)
  def un(x):return round(max(0,min(1,x))*65535)
  vx=struct.pack('<hhhbbbBBBBHH',*(round(x*10000)for x in pos),*(sn(x)for x in n),colour>>16,(colour>>8)&255,colour&255,k,un(u),un(v))
  self.tri.append(self.v.setdefault(vx,len(self.v)))
 def finish(self):
  print('LAYER',len(self.v),'vertices',len(self.tri)//3,'triangles')
  assert len(self.v)<65536
  return [len(self.v),base64.b64encode(b''.join(self.v)+struct.pack('<%dH'%len(self.tri),*self.tri)).decode()]
passes=[Pass()for _ in range(4)]
def identify(m,x,y,z):
 if m=='body_paint':return 1,0x596373
 if m=='body_chrome':return 2,0xdedede
 if m=='body_plastic':return 0,0x24262a
 if m=='body_focus':return 0,0x090b0e
 if m=='body_print':return 0,0x626568
 if m=='win_frame':return 0,0x1c1e22
 if m=='material':return (13 if x<-.55 and -.47<z<.42 and abs(z)<.42 else 3),0x293339
 if m in ('mirror','mirror_int.'):return 17,0x788791
 if m=='tree':return 26,0x334835
 if m=='tree_rope':return 0,0xb3ada2
 if m=='Material.001':return (4 if abs(x)>.494 else 5),0xd6d2c8
 if m=='bmw_logo':return 12,0xffffff
 if m=='alum':return 2,0xa8a8a8
 if m=='Material.013':return 2,0xbdb6a4
 if m=='headlight_signal_lights':return (22,0xffffff) if z>0 else (6,0xc17a2f)
 if m=='headlight':return 10,0x9ea3aa
 if m.startswith('tire'):return 16,0x26282a
 if m.startswith('blt') or m=='material_35':return 2,0x999495
 if m.startswith('disk_paint'):return 24,0x494950
 if m.startswith('disk_brake_tr'):return 0,0xb91106
 if m.startswith('disk_brake'):return 25,0x7d7e82
 if m.startswith('disk'):return 19,0xbabcc2
 if m.startswith('bbs_tex'):return 23,0xffffff
 if m in ('.001','material_47'):return 11,0xf6f5ed
 if m.startswith('number_texture'):return 0,0x1e2025
 if m in ('Driver coat','mirror_int._focus'):return 15,0x39373a
 return 0,0x131519
def xyzGame(v):return (v.x,v.z,-v.y)
for ob in [*original,driver]:
 layer=group(ob);dest=passes[layer];mesh=ob.data
 if layer>=2 and (ob.parent.location.x<0 or ob.parent.location.y<0):continue
 transform=ob.matrix_basis if layer>=2 else ob.matrix_world
 nm=transform.to_3x3().inverted().transposed()
 p=[xyzGame(transform@v.co) for v in mesh.vertices]
 ns=[xyzGame((nm@n.vector).normalized())for n in mesh.corner_normals]
 uvset=mesh.uv_layers[0].data if mesh.uv_layers else None
 mesh.calc_loop_triangles()
 for tri in mesh.loop_triangles:
  name=mesh.materials[tri.material_index].name
  center=xyzGame(transform@tri.center)
  k,rgb=identify(name,*center)
  for j in tri.loops:
   pt=p[mesh.loops[j].vertex_index]
   x,y,z=pt
   u,v=uvset[j].uv if uvset else (.5,.5)
   if k==11:
    u=(x if z>0 else -x)/.52+.5
    v=(y-(.6914 if z>0 else .3254))/(.1104 if z>0 else .1055)
   if k in [6,10,22]:
    u=u%1.;v=v%1.
   dest.put(pt,ns[j],k,rgb,u,v)
Path('e34Mesh.js').write_text('export const model='+json.dumps([obj.finish()for obj in passes])+'\n')
for ob in [*original,driver]:ob.select_set(False)
for image in bpy.data.images:
 if not image.packed_file:image.pack()
bpy.context.preferences.filepaths.save_version=0
Path('e34Count.txt').write_text(str(sum(ob.type=='MESH'for ob in scene.objects)))
bpy.ops.wm.save_as_mainfile(filepath=str(Path('e34.blend').resolve()),compress=True)
