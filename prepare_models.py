# SPDX-License-Identifier: AGPL-3.0-only
"""Bake two external, independently licensed GLBs into vertex buffers.
Usage: blender -b --factory-startup --python-exit-code 1 -P prepare_models.py -- DIR
See VEHICLES.md for attribution, upstream files, sources and licenses.
"""
import bpy,bmesh,json,sys,zlib,struct,base64,math
from mathutils import Vector
from pathlib import Path
src=Path(sys.argv[sys.argv.index('--')+1]).resolve()
out=Path(__file__).parent
bpy.context.preferences.filepaths.save_version=0
colors={0:0x15191e,1:0x8398aa,2:0xe4e6ed,3:0x40516a,6:0xdf811b,7:0xf38f14,8:0xa50910,9:0xad0c0f,10:0xcacdd0,11:0xeeeeee,13:0x263244,15:0x947b6b,16:0x2a292c,17:0x9cadbd,18:0x9f1521,19:0xbfc4c9,20:0x651011,25:0x707575,28:0x6a7280,29:0xffffff,30:0x55bbff,31:0x1933bc,32:0xef1933}
class Buffer:
 def __init__(self):
  self.v=bytearray();self.idx=bytearray();self.at={}
 def insert(self,point,normal,material,uv=None,color=None):
  x,y,z=point;nx,ny,nz=normal
  if uv is None:uv=(x*2.7%1,y*3.1%1) if 6<=material<=10 else (0,0)
  c=colors[material] if color is None else color
  data=struct.pack('<hhhbbbBBBBHH',*[round(j*10000)for j in point],*[round(v*127)for v in normal],c>>16,(c>>8)&255,c&255,material,*[max(0,min(65535,round(t*65535)))for t in uv])
  if data not in self.at:
   self.at[data]=len(self.at);self.v.extend(data)
  self.idx.extend(struct.pack('<I',self.at[data]))
 def finish(self):
  n=len(self.at)
  indices=self.idx if n>65535 else b''.join(struct.pack('<H',i[0]) for i in struct.iter_unpack('<I',self.idx))
  print('packed',n,len(self.idx)//12,flush=True)
  return [n,base64.b64encode(zlib.compress(self.v+indices,9)).decode()]
def patch(buf,kind,func,nu=1,nv=1):
 for i in range(nu):
  for j in range(nv):
   vertices=[]
   for ix,iy in [(0,0),(1,0),(1,1),(0,1)]:
    u=(i+ix)/nu;v=(j+iy)/nv
    a=Vector(func(u,v))
    n=(Vector(func(u+.001,v))-a).cross(Vector(func(u,v+.001))-a).normalized()
    vertices.append((a,n,kind,(u,v)))
   for idx in (0,1,2,0,2,3):buf.insert(*vertices[idx])
def reduce_geometry(o,ratio):
 if ratio>=1:return
 m=o.data.copy();bm=bmesh.new();bm.from_mesh(m)
 bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.00001)
 bm.to_mesh(m);bm.free()
 o.data=m
 modifier=o.modifiers.new('Driving distance','DECIMATE');modifier.ratio=ratio
 modifier.use_collapse_triangulate=True
def read_car(mb):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=str(src/('mercedes.glb' if mb else '8a6f1.glb')))
 bpy.context.view_layer.update()
 body,glass,wheel=[Buffer() for i in range(3)]
 keep=[]
 for o in bpy.data.objects:
  if o.type!='MESH':continue
  name=o.name
  if mb:
   rolling=name.startswith(('Tire_','Wheel_','Brake_Rotor'))
   if rolling:
    if 'FR' not in name or name.startswith(('Tire_','Wheel_')):continue
   elif not name.startswith(('Door_','DoorCard_','Front_Bumper','Front_License','Rear_Quarter','Rear_Bumper','Rear_License','RearWindow','Windshield','Fender','Body_','Hood_','Headlight','Taillight','Trunk_','W140_','Wiper','Roof_','Interior_','Seat_','RearSeat_','SteeringWheel_','Wheelhouse','Side_','Third_','Sunroof','Badge','Exhaust_Tail','Underbody','Sill_')):continue
   if any(x in name for x in ('DrivingSchool','Hinge','GasStrut','Crash','LockStriker','Latch','Decal','Strap','Holder','Hood_Inner','Trunk_Carpet','ToolKit','Toolkit','Trunk_Floor','Trunk_Lid_Inner')):continue
   if name.startswith(('Seat_','RearSeat','Interior_','DoorCard','SteeringWheel','Roof_Antenna')) and len(o.data.polygons)>150:reduce_geometry(o,.14)
   elif name.startswith('Badge'):reduce_geometry(o,.2)
   elif len(o.data.polygons)>2400 and not rolling:reduce_geometry(o,.82)
  else:
   if name.startswith(('weel','Sphere_','nomer','Cylinder.002')):continue
   rolling=name.startswith('Componente')
   if rolling:reduce_geometry(o,.22)
   elif name.startswith('bamper'):reduce_geometry(o,.08)
   elif name.startswith('karkas'):reduce_geometry(o,.45)
   elif len(o.data.polygons)>4200:reduce_geometry(o,.26)
  keep.append((o,rolling))
 graph=bpy.context.evaluated_depsgraph_get()
 for obj,rolling in keep:
  o=obj.evaluated_get(graph);m=o.data;name=o.name;M=o.matrix_world
  R=M.to_3x3().inverted_safe().transposed()
  m.calc_loop_triangles()
  points=[M@v.co for v in m.vertices]
  normals=[R@v.normal for v in m.vertices]
  indices=[p.material_index for p in m.polygons]
  mats=[v.name for v in m.materials]
  for tri in m.loop_triangles:
   mat=mats[indices[tri.polygon_index]]
   color=None
   if mb:
    kind={'paint_polar_white':1,'paint_white_inner':1,'paint_sacco_grey':28,'chrome':2,'alloy_silver':19,'mirror_chrome':17,'tire_rubber':16,'glass_headlight_fluted':10,'glass_headlight':10,'glass_turn_clear':6,'glass_turn_clear.001':6,'taillight_red':9,'taillight_smoked_white':10,'taillight_center_strip':8,'taillight_reflector_red':8,'brake_rotor':25,'exhaust_steel':19,'license_plate':11,'amber_bulb':6,'xenon_bulb':10}.get(mat,0)
    if mat.startswith('champignon'):kind=15;color=0xd2b392
    if 'wood' in mat:kind=15;color=0x663617
    if 'glass_turn' in mat:kind=6
    if mat=='taillight_smoked_white' and abs(points[tri.vertices[0]].x)>.726:kind=7
    if 'decal_' in mat:continue
   else:
    kind={'tonirovka':3,'yellow':1,'hrom':2,'glass':10,'orange':6,'17.001':19,'20.001':19,'7.001':16 if rolling else 0,'15.001':19,'29.001':19,'23.001':25}.get(mat,0)
    if name.startswith('gabarity back'):kind=7
    if name.startswith('fary back'):kind=9
    if name.startswith('znachok'):color=0xbc1619
    if rolling and sum(points[i].x for i in tri.vertices)<.885*3:continue
   buf=wheel if rolling else glass if kind in (3,13) else body
   for i in tri.vertices:
    x,y,z=points[i];a,b,c=normals[i];uv=None
    if mb:
     pt=(x,z,-y);norm=(a,c,-b)
     if rolling:pt=(x-.8015,z-.344,1.52-y)
     if kind==11:uv=(.5+(-x if y>0 else x)/.52,(z-(.4 if y>0 else .673))/.112)
    else:
     pt=((x-.88925)*.7,(z+.99)*.716,(y-4.878)*.708)
     norm=(a,c,b)
     if rolling:pt=((x-1.848)*.702,(z+.549)*.68,(y-3.166)*.68)
    buf.insert(pt,Vector(norm).normalized(),kind,uv,color)
 if mb:
  from winter_rims import alloy
  alloy(wheel,patch,.349,.117,5,'monoblock')
  # Glass surfaces close the window seal loops of the open inspection model.
  for side in (-1,1):
   for front in (True,False):
    def pane(u,v):
     z=(-.926+.732*v)*(1-u)+.143*u if front else .145*(1-u)+(1.34-.325*v)*u
     y=(.917 if front else .935)+(.505 if front else .49)*v+.024*max(z,0)
     return (side*(.889-.249*v+.014*math.sin(v*math.pi)),y,z)
    patch(glass,3,pane,10,9)
  patch(glass,3,lambda u,v:((2*u-1)*(.825-.214*v),.918+.509*v+.028*(1-(2*u-1)**2),-.949+.741*v-.026*(1-(2*u-1)**2)),18,11)
  patch(glass,3,lambda u,v:((2*u-1)*(.819-.203*v),.972+.457*v+.028*(1-(2*u-1)**2),1.79-.82*v+.02*(1-(2*u-1)**2)),18,11)
  patch(glass,3,lambda u,v:((2*u-1)*.383,1.48-.021*(2*u-1)**2,-.048+.415*v),14,5)
 else:
  for front in (True,False):
   patch(body,11,lambda u,v:((u-.5)*(-.51 if front else .51),(.261 if front else .46)+v*.112,(-1.854 if front else 2.227)))
  # Dark bulkhead and parcel shelf behind smoked glazing
  patch(body,0,lambda u,v:((u-.5)*1.44,.733,1.56*v-.45))
  for side in (-1,1):
   # Chrome sill moulding, door cups, pull handles, tail light bezels
   patch(body,2,lambda u,v:(side*(.756-.021*(u-.42)**2),.753+.011*v,-.576+u*1.992),16)
   for h in (-.039,.836):
    patch(body,0,lambda u,v:(side*.767,.651+.041*v,h+.164*u),4)
    patch(body,2,lambda u,v:(side*(.768+.023*math.sin(math.pi*u)+.003*math.sin(math.pi*v)),.668+.024*v,h+.005+.154*u),8,3)
   def lamp(u,v):
    return (side*(.338+.296*u),.489+.106*v,2.218+.017*(v-.5)-.017*(2*u-1)**2)
   for e in (0,.914):
    patch(body,2,lambda u,v:lamp(u,e+v*.086),9,1)
   for e in (0,.48,.96):
    patch(body,2,lambda u,v:lamp(e+.04*u,v),1,3)
   patch(body,7,lambda u,v:lamp(.52+.44*u,.1+.8*v),8,3)
   patch(body,9,lambda u,v:lamp(.04+.44*u,.1+.8*v),8,3)
   patch(body,15,lambda u,v:(side*.342+.438*(u-.5),.71+v*.39,.344+v*.107+.037*math.cos(u*math.pi*2)),10,4)
 arr=[b.finish()for b in (body,glass,wheel)]
 (out/('w140.js' if mb else 'vaz.js')).write_text('export default '+json.dumps(arr,separators=(',',':'))+'\n')
if __name__=='__main__':
 sys.path.insert(0,str(out))
 read_car(True)
