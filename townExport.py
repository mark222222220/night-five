# Run after editing the linked source meshes of town.blend in Blender.
import bpy, numpy as np, struct, base64, gzip
from pathlib import Path
P=Path(__file__).resolve().parent
assets={o['asset_key']:o for o in bpy.data.collections['01  Библиотека деталей'].objects if o.get('asset_key')}
mats={m['game_mode']:m for m in bpy.data.materials if 'game_mode' in m}
assert assets and mats,'Откройте исходную сцену town.blend'
def export():
 # Geometry comes from evaluated Blender meshes, including UV maps, material
 # assignments and original per-vertex colours. Scene instances stay linked.
 buf=bytearray()
 for name,obj in assets.items():
  geo=obj.data;geo.calc_loop_triangles()
  n=len(geo.vertices)
  pos=np.zeros((n,3),np.float32);geo.vertices.foreach_get('co',pos.ravel())
  rgba=np.zeros((n,4),np.float32);geo.color_attributes['Тон'].data.foreach_get('color_srgb',rgba.ravel())
  uv=np.zeros((len(geo.loops),2),np.float32);geo.uv_layers[0].data.foreach_get('uv',uv.ravel())
  li=np.empty(len(geo.loops),np.int32);geo.loops.foreach_get('vertex_index',li)
  st=np.zeros((n,2),np.float32);st[li]=uv
  mat_for_slot={j:list(mats.keys())[list(mats.values()).index(m)] for j,m in enumerate(geo.materials)}
  kinds=np.zeros(n,np.uint8)
  for poly in geo.polygons:
   kind=mat_for_slot[poly.material_index]
   for idx in poly.vertices:kinds[idx]=kind
  loops=np.empty((len(geo.loop_triangles),3),np.int32);geo.loop_triangles.foreach_get('loops',loops.ravel())
  normals=np.zeros((len(li),3),np.float32)
  geo.corner_normals.foreach_get('vector',normals.ravel())
  assert np.isfinite(normals).all(),name
  norm=np.column_stack((normals[:,0],normals[:,2],-normals[:,1]))
  compressed=np.clip(np.rint(norm*127),-127,127).astype(np.int8)
  zz=compressed.view(np.uint8).astype(np.uint64)
  key=(li.astype(np.uint64)<<24)|(zz[:,2]<<16)|(zz[:,1]<<8)|zz[:,0]
  _,slots,inv=np.unique(key,return_index=True,return_inverse=True)
  tris=inv[loops];points=li[slots];n=len(points)
  values=np.zeros((n,9),np.float32)
  values[:,0]=pos[points,0];values[:,1]=pos[points,2];values[:,2]=-pos[points,1]
  values[:,3:6]=rgba[points,:3];values[:,6:8]=st[points];values[:,8]=kinds[points]
  assert np.isfinite(values).all()
  buf.extend(struct.pack('<16sII',name.encode(),n,tris.size))
  buf.extend(values.tobytes());buf.extend(tris.astype(np.uint16 if n<65536 else np.uint32).tobytes())
  buf.extend(compressed[slots].tobytes())
  if len(buf)%4:buf.extend(bytes(4-len(buf)%4))
 packed=base64.b64encode(gzip.compress(buf,compresslevel=6,mtime=0)).decode()
 (P/'townMesh.tmp').write_text("export default '"+packed+"'\n")
 (P/'townMesh.tmp').replace(P/'townMesh.js')
 print('Blender geometry / bytes',len(buf),len(packed))

export()
