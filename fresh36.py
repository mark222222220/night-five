"""Small hanging air fresheners, dimensions in metres. Blender 5, run in background."""
import bpy, math, zlib, struct, json, base64
from pathlib import Path
from math import sin,cos,pi,radians
from mathutils import Vector
D=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(x):
 x/=255
 return x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4
palette={}
def surface(key,col,rough=.52,metal=0):
 m=bpy.data.materials.new(key)
 m.use_nodes=True
 rgb=tuple(lin(col>>k&255) for k in (16,8,0))
 sh=m.node_tree.nodes.get('Principled BSDF')
 m.diffuse_color=(*rgb,1)
 sh.inputs['Base Color'].default_value=m.diffuse_color
 sh.inputs['Metallic'].default_value=metal
 sh.inputs['Roughness'].default_value=rough
 palette[key]=(col,rough,metal)
 return m
gold=surface('Brass',0xdb9d54,.28,.66)
nickel=surface('Nickel',0xb6b8bf,.25,.78)
black=surface('Walnut black',0x181a20,.29)
ink=surface('Graphite ink',0x2d3140,.6)
ivory=surface('Ivory',0xffe6b2,.47)
cedar=surface('Cedar',0xb87843,.53)
honey=surface('Amber glass',0xa8470e,.115,.22)
cherry=surface('Cherry',0xd7112e,.178,.08)
wine=surface('Carmine',0xa3081e,.21)
green=surface('Green leaf',0x469743,.37)
vein=surface('Vein',0xb7b65f,.4)
orange=surface('Tangerine',0xf26623,.41)
aqua=surface('Turquoise',0x53c2b4,.39)
groups=[]
def start(name):
 global base
 base=bpy.data.objects.new(name,None);sc.collection.objects.link(base)
 base.empty_display_size=.01;base.location.x=(len(groups)-1.5)*.11
 groups.append(base)
def obj(name,m,bevel=0,smooth=True):
 o=bpy.context.object;o.name=name;o.parent=base;o.data.materials.append(m)
 if bevel:
  mod=o.modifiers.new('Rolled edge','BEVEL');mod.segments=3;mod.width=bevel;mod.harden_normals=True
  w=o.modifiers.new('Highlights','WEIGHTED_NORMAL');w.keep_sharp=True
 if smooth:
  for f in o.data.polygons:f.use_smooth=True
 return o
def pt(x,y,z):return (x*.001,-z*.001,y*.001)
def box(m,x,y,z,w,h,d,r=0,label='Inset'):
 bpy.ops.mesh.primitive_cube_add(size=1,location=pt(x,y,z))
 o=bpy.context.object;o.dimensions=(w*.001,d*.001,h*.001);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return obj(label,m,r*.001,False)
def drum(m,x,y,z,r,h,up=False,label='Round'):
 bpy.ops.mesh.primitive_cylinder_add(vertices=56,radius=r*.001,depth=h*.001,location=pt(x,y,z),rotation=(0 if up else pi*.5,0,0))
 return obj(label,m,min(h*.14,.38)*.001)
def ring(m,x,y,z,r,t,up=False,label='Ring'):
 bpy.ops.mesh.primitive_torus_add(major_radius=r*.001,minor_radius=t*.001,major_segments=60,minor_segments=7,location=pt(x,y,z),rotation=(0 if up else pi*.5,0,0))
 return obj(label,m)
def berry(m,x,y,z,r,h,d,angle=0,label='Stone fruit'):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=22,radius=1,location=pt(x,y,z))
 o=obj(label,m);o.scale=(r*.001,d*.001,h*.001);o.rotation_euler.y=radians(angle)
 return o
def path(m,verts,r,name='Stem'):
 data=bpy.data.curves.new(name,'CURVE');data.dimensions='3D';data.resolution_u=6;data.bevel_depth=r*.001;data.bevel_resolution=2;data.use_fill_caps=True
 curve=data.splines.new('BEZIER');curve.bezier_points.add(len(verts)-1)
 for b,xyz in zip(curve.bezier_points,verts):
  b.co=pt(*xyz);b.handle_left_type=b.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,data);o.parent=base;sc.collection.objects.link(o);data.materials.append(m)
def loop(y=-70):
 ring(gold,0,y,1.7,2.1,.56,False,'Crimped eye')
start('01 • Cherry pair')
berry(cherry,-12.1,-110.9,2.1,14.4,14.2,13.8)
berry(wine,13,-118.5,-4.1,14.3,14.5,13.8)
for x,y,z in [(-12.1,-110.9,2.1),(13,-118.5,-4.1)]:
 path(green,[(0,-70,0),(x*.71,-81,1),(x,y+12,z)],1.04)
 berry(wine,x,y+13,z,3.8,1.8,3.7)
berry(green,12.8,-74.7,1.92,13.8,5.17,2,23,'Pressed leaf')
path(vein,[(1,-71,3),(12,-74,4.1),(24,-80,2.2)],.42,'Midrib')
loop()
start('02 • Vinyl')
drum(black,0,-98,0,31.5,3.4,label='Pressed vinyl')
for i in range(10):ring(ink,0,-98,1.64,13.2+i*1.82,.15,False,'Groove')
for d in (-1,1):
 drum(orange,0,-98,d*1.77,11.8,.29)
 ring(ivory,0,-98,d*1.97,10.3,.24)
 drum(black,0,-98,d*2,1.42,.37)
 for i,w in enumerate((12,8,5)):box(ivory,0,-101-i*.99,d*2.08,w,.39,.2)
 box(ink,0,-92.65,d*2.04,11.7,1.97,.25)
loop()
start('03 • Amber')
drum(honey,0,-107,0,16.3,31.1,True,'Faceted bottle')
ring(gold,0,-121,0,16,.91,True)
ring(gold,0,-93,0,16,.82,True)
berry(honey,0,-92,0,16.2,5.7,16.2)
drum(gold,0,-87.5,0,8.5,5,True)
drum(cedar,0,-78,0,13,14.4,True,'Wooden diffuser')
for i in range(4):ring(honey,0,-82.4+i*2.79,0,12.9,.27,True,'Wood grain')
for d in (-1,1):
 drum(black,0,-106,16.05*d,8.6,2.25)
 ring(gold,0,-106,17.11*d,7.99,.43)
 for i in [-1,0,1]:
  p=box(ivory,3.4*i,-106,17.3*d,1.85,7.5,.4)
  p.rotation_euler.y=.39
loop()
start('04 • Mixtape')
box(black,0,-93,0,78,50,5.8,2.53,'ABS shell')
box(ink,0,-93,0,76.8,48.6,5.94,1.95)
for d in (-1,1):
 box(ivory,0,-89,d*3.1,69.3,31.4,.61,.298,'Paper label')
 for j,m in enumerate([aqua,orange,black]):box(m,0,-99-j*1.86,d*3.6,69.1,1.86,.42)
 box(ink,0,-91,d*3.67,49,11,.64,.313)
 box(black,0,-91,d*4.08,13.7,7,.28)
 for x in (-17.5,17.5):
  drum(black,x,-91,3.9*d,7.8,.8)
  ring(ivory,x,-91,4.63*d,4.89,1.04)
  for i in range(6):
   a=pi*i/3
   drum(ivory,x+3.45*cos(a),-91+3.45*sin(a),d*4.6,.88,.68)
 box(orange,-27,-79.2,d*3.78,10.7,6.1,.72)
 for i,w in enumerate([42,29]):box(black,-16+w/2,-78-i*2.7,d*3.78,w,1.04-i*.52,.55)
 box(black,0,-112,d*3.37,48,9.6,1.9,.94)
 for x in (-35,35):
  for y in (-72,-114):drum(nickel,x,y,d*3.3,1.24,.67)
 for x in (-16,-10,10,16):drum(ink,x,-113,d*4.37,1.91,.54)
loop()
bpy.context.view_layer.update()
deps=bpy.context.evaluated_depsgraph_get()
output=[]
for root in groups:
 sets={}
 for part in root.children:
  ob=part.evaluated_get(deps)
  mat=part.data.materials[0].name
  keys,indices=sets.setdefault(mat,({},[]))
  mesh=ob.to_mesh();mesh.calc_loop_triangles()
  M=root.matrix_world.inverted() @ ob.matrix_world
  R=M.to_3x3().inverted().transposed()
  for tri in mesh.loop_triangles:
   for idx in tri.loops:
    v=M@mesh.vertices[mesh.loops[idx].vertex_index].co
    n=(R@mesh.corner_normals[idx].vector).normalized()
    key=struct.pack('<hhhbbb',*[round(x*100000) for x in (v.x,v.z,-v.y)],*[round(x*127)for x in(n.x,n.z,-n.y)])
    indices.append(keys.setdefault(key,len(keys)))
  ob.to_mesh_clear()
 items=[]
 for m,(v,i) in sets.items():
  data=b''.join(v)+bytes(len(v)%2)+struct.pack('<%dH'%len(i),*i)
  items.append([m,*palette[m],len(v),base64.b64encode(zlib.compress(data,9)).decode()])
 output.append(items)
 print(root.name,sum(len(mat[1])//3 for mat in sets.values()))
(D/'fresh-data.js').write_text('export default '+json.dumps(output,ensure_ascii=False,separators=(',',':'))+'\n')
for area in bpy.context.screen.areas:
 if area.type=='VIEW_3D':
  space=area.spaces.active;space.clip_start=.0008
  space.region_3d.view_distance=.43;space.region_3d.view_location=(0,0,-.093)
  space.shading.color_type='MATERIAL'
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Fresheners.blend'),compress=True)

