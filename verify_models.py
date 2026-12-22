import bpy,os,pathlib
for name in ['interior','gloves','town','branch','winter']:
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'.blend'),load_ui=False)
 meshes=[m for m in bpy.data.meshes if m.users]
 missing=[m.name for m in bpy.data.images if m.source=='FILE' and not m.packed_file and m.filepath]
 nmap=sum(1 for m in bpy.data.images if m.packed_file)
 print('VERIFIED',name,len(bpy.data.objects),len(meshes),sum(len(m.vertices) for m in meshes),nmap,missing,flush=True)
 assert meshes and not missing
