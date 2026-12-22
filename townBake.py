"""Rebuild the packed browser mesh and the editable, self-contained Blender scene."""
import base64, json, os, pathlib, subprocess, shutil, sys
base=pathlib.Path(__file__).resolve().parent
os.chdir(base)
blender=sys.argv[1] if len(sys.argv)>1 else shutil.which('blender') or os.environ.get('BLENDER','blender')
def data(path):
 return 'data:image/jpeg;base64,'+base64.b64encode((base/path).read_bytes()).decode()
(base/'townTextures.js').write_text('export const images='+json.dumps([data('town_diff.jpg'),data('town_nor_gl.jpg')])+'\n')
(base/'townLabels.js').write_text('export default '+json.dumps(data('townLabels.jpg'))+';\nexport const plates='+json.dumps('data:image/png;base64,'+base64.b64encode((base/'plates.png').read_bytes()).decode())+';\n')
subprocess.run(['node','townCars.mjs'],check=True)
subprocess.run([blender,'-b','--factory-startup','-t','2','--python-exit-code','1','-P','town.py'],check=True)
