"""Bundle original, full-resolution textures for offline use without external requests."""
from pathlib import Path
import json,base64
P=Path(__file__).resolve().parent
source={
'hide':'leather_white_Diffuse_2k.jpg',
'pores':'leather_white_nor_gl_2k.jpg',
'rough':'leather_white_arm_2k.jpg',
'weave':'stretch_poplin_nor_gl_2k.jpg',
'wood':'walnut_veneer_02_Diffuse_2k.jpg',
'veins':'walnut_veneer_02_nor_gl_2k.jpg'
}
def file(p):
 return 'data:image/'+('png' if p.suffix=='.png' else 'jpeg')+';base64,'+base64.b64encode(p.read_bytes()).decode()
bark={'birch':'birch_bark_diffuse_2k.jpg','birch_nor':'birch_bark_normal_2k.jpg'}
if __name__=='__main__':
 (P/'birch.js').write_text('export const bark='+json.dumps({k:file(P/'surface'/v) for k,v in bark.items()})+';\n')
 (P/'scans3.js').write_text('export const rooms='+json.dumps(file(P/'rooms.png'))+';\nexport const skins='+json.dumps({k:file(P/'surface'/v) for k,v in source.items()},separators=(',',':'))+';\n')
