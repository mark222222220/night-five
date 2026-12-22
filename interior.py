"""E34 cabin. Blender 5.x asset builder. Run in background with --factory-startup.
All dimensions are metres. The root converts vehicle (X,Y,-Z) coordinates to Z-up.
The layout contains dimensions, pivots and the custom-painted dials used here.
"""
import bpy, bmesh, math, struct, json, gzip, zlib, base64, random, tempfile, shutil
import numpy as np
from math import sin, cos, pi, sqrt, atan2, exp
from mathutils import Matrix, Vector
from pathlib import Path
from collections import defaultdict
ROOT=Path(__file__).resolve().parent
layout=json.loads(gzip.decompress((ROOT/'interior-layout.json.gz').read_bytes()))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.unit_settings.system='METRIC'
sc.unit_settings.scale_length=1
TAU=pi*2
I=Matrix.Identity(4)
trans=Matrix.Translation
rx=lambda a:Matrix.Rotation(a,4,'X')
ry=lambda a:Matrix.Rotation(a,4,'Y')
rz=lambda a:Matrix.Rotation(a,4,'Z')
def decode(m):
    return Matrix([m[i:i+4] for i in range(0,16,4)]).transposed()
def name(s):
    return {'shell':'01 Cabin · Shell and seating','hood':'02 Curved instrument binnacle','face':'03 Gauge pack','wheel':'04 Steering wheel · four spoke','rack':'Steering column','consoleFace':'05 Radio, ventilation and HVAC','controls':'06 Switches','branch':'07 Hanging scent','sideGlass':'08 Door window','shifter':'09 Leather shift lever'}.get(s,s.replace('_',' ').title())
def section(n):
    obj=bpy.data.objects.new(name(n),None);sc.collection.objects.link(obj)
    obj.empty_display_size=.022;obj.empty_display_type='PLAIN_AXES'
    d=layout['nodes'][n];obj.parent=nodes.get(d['parent']);obj.matrix_local=(I if d['parent'] else rx(pi*.5)) @ decode(d['m'])
    return obj
layout['nodes']['economy']={'parent':'face','m':[1,0,0,0,0,1,0,0,0,0,1,0,.059,.006,.00258,1]}
for key in ['mileage','trip']:
    layout['materials'][key]=dict(color=0xffffff,alpha=1,lit=False,side=0)
nodes={}
for n in layout['nodes']:nodes[n]=section(n)
style={
'denim':(0x1f2835,.93,.0),'firInk':(0x538566,.86,0),'firEdge':(0x7aa385,.74,.02),
'leather':(0x353335,.45,.0),'matte':(0x242427,.76,.0),'plastic':(0x303034,.56,.01),
'dark':(0x151619,.65,.0),'thread':(0x534c43,.53,.0),'wood':(0x482819,.445,.0),
'edge':(0xa4a6aa,.26,.65),'piping':(0x171719,.37,.0),'rim':(0x343333,.345,.01),
'pad':(0x343336,.525,.0),'stitch':(0x6d5b4b,.65,.0),'saddle':(0x332e2d,.62,.0),
'chrome':(0xd8d4cf,.145,.83),'metal':(0x3c4148,.325,.72),'seat':(0x363639,.74,.0),
'carpet':(0x18191c,.92,.0),'card':(0x28272a,.49,.0),'case':(0x17191c,.445,.26),
'Enamel':(0xffffff,.125,.17),'ShiftPattern':(0xffffff,.145,.175),'glassMat':(0x585967,.087,.37),
'controlGlass':(0x615c58,.16,.18),'green':(0x10321d,.91,.0),'vent':(0x131417,.728,.01),'grille':(0x212326,.57,.03)}
for key,(col,rough,metal) in style.items():
    m=layout['materials'].setdefault(key,dict(alpha=1,lit=True,side=0))
    m.update(color=col,rough=rough,metal=metal)
layout['materials']['controlGlass']['alpha']=.092
layout['materials']['glassMat']['alpha']=.115
import sys
sys.path.insert(0,str(ROOT))
from surfaceBake import source
def surface_scan(key):
    img=bpy.data.images.load(str(ROOT/'surface'/source[key]))
    img.colorspace_settings.name='Non-Color'
    img.pack()
    return img
scans={key:surface_scan(key) for key in source}
materials={}
layout['materials']['label_branch']['color']=0x766947
tmp=tempfile.TemporaryDirectory(prefix='e34-interior-',dir=ROOT)
for key,d in layout['materials'].items():
    m=bpy.data.materials.new(key)
    m.use_nodes=True
    tree=m.node_tree;shader=tree.nodes.get('Principled BSDF');rgba=[((d['color']>>s&255)/255)**2.2 for s in (16,8,0)]+[1]
    m.diffuse_color=rgba
    shader.inputs['Base Color'].default_value=rgba
    shader.inputs['Roughness'].default_value=d.get('rough',.51)
    shader.inputs['Metallic'].default_value=d.get('metal',0)
    shader.inputs['Alpha'].default_value=d.get('alpha',1)
    lit=not d.get('lit',True) and d['alpha']>.98
    if lit:
        shader.inputs['Emission Color'].default_value=rgba
        shader.inputs['Emission Strength'].default_value=.97
    if d.get('png'):
        path=Path(tmp.name)/(key+'.png')
        path.write_bytes(base64.b64decode(d['png']))
        img=bpy.data.images.load(str(path));img.pack()
        tex=tree.nodes.new('ShaderNodeTexImage');tex.image=img;tex.location=(-430,140)
        tree.links.new(tex.outputs['Color'],shader.inputs['Base Color'])
        if lit:tree.links.new(tex.outputs['Color'],shader.inputs['Emission Color'])
        if key in ('Sheen','Frost'):tree.links.new(tex.outputs['Alpha'],shader.inputs['Alpha'])
    if key in ('denim','leather','rim','pad','plastic','card','seat','wood','matte','saddle','carpet','dark'):
        def channel(name,x,y):
            image=tree.nodes.new('ShaderNodeTexImage');image.image=scans[name];image.location=(x,y)
            return image.outputs['Color']
        weave=key in ('carpet','denim')
        wood=key=='wood'
        normal=tree.nodes.new('ShaderNodeNormalMap');normal.location=(-320,-330)
        normal.inputs['Strength'].default_value=.64 if wood else .77 if key in ('matte','dark','plastic') else 1.22
        tree.links.new(channel('weave' if weave else 'veins' if wood else 'pores',-810,-350),normal.inputs['Color'])
        tree.links.new(normal.outputs['Normal'],shader.inputs['Normal'])
        if not weave:
            dye=tree.nodes.new('ShaderNodeMixRGB');dye.blend_type='MULTIPLY';dye.location=(-360,520)
            dye.inputs[0].default_value=1
            dye.inputs[1].default_value=(.108,.047,.022,1) if wood else [rgba[0]*1.61,rgba[1]*1.63,rgba[2]*1.81,1]
            tree.links.new(channel('wood' if wood else 'hide',-810,580),dye.inputs[2])
            tree.links.new(dye.outputs[0],shader.inputs['Base Color'])
            if not wood:
                sep=tree.nodes.new('ShaderNodeSeparateColor');sep.location=(-497,103)
                tree.links.new(channel('rough',-810,120),sep.inputs['Color'])
                mul=tree.nodes.new('ShaderNodeMath');mul.operation='MULTIPLY';mul.location=(-275,140)
                mul.inputs[1].default_value=d.get('rough',.52)*1.52
                tree.links.new(sep.outputs[1],mul.inputs[0]);tree.links.new(mul.outputs[0],shader.inputs['Roughness'])
            else:shader.inputs['Roughness'].default_value=.263
    materials[key]=m
tmp.cleanup()
# Mesh storage is split into editable pieces in the .blend and batched by material at export.
batches=defaultdict(lambda:[[],[],[],[]])
def part(node,mat,tag,verts,faces,xf=I,uv=None,norm=None,reverse=False):
    vs,fs,texs,ns=batches[(node,mat,tag)]
    count=len(vs);n=len(verts);r=xf.to_3x3()
    vs.extend(tuple(xf@Vector(p)) for p in verts)
    if reverse:faces=[tuple(reversed(f)) for f in faces]
    fs.extend(tuple(count+k for k in f) for f in faces)
    if norm is not None:ns.extend(tuple((r@Vector(v)).normalized()) for v in norm)
    else:ns.extend([(0.,0.,0.)]*n)
    if uv is not None:texs.extend(uv)
    else:
        for j in range(n):
            x,y,z=vs[count+j]
            texs.append((x*5+z*2,y*5-z*3.2))
def box(node,mat,tag,pos,size,rad=.001,xf=I,n=2):
    # Bevelled and normal weighted in Blender. The inner flat faces retain their broad reflections.
    bm=bmesh.new();half=Vector(size)*.5
    bmesh.ops.create_cube(bm,size=1)
    bmesh.ops.scale(bm,vec=Vector(size),verts=bm.verts[:])
    rad=max(.00001,min(min(size)*.485,rad))
    bmesh.ops.bevel(bm,geom=bm.edges[:],offset=rad,segments=n,profile=.5,affect='EDGES')
    bm.normal_update();bm.verts.index_update()
    verts=[tuple(v.co) for v in bm.verts];faces=[tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free();norm=[];uv=[]
    for v in verts:
        nv=Vector([(1 if a>0 else -1)*max(abs(a)-b+rad,0) for a,b in zip(v,half)]).normalized()
        norm.append(nv)
        x,y,z=v
        sx=max(0,min(1,(abs(nv.x)-.48)*2));sy=max(0,min(1,(abs(nv.y)-.48)*2))
        uv.append(((z*sx+x*(1-sx))*5,(z*sy+y*(1-sy))*5))
    part(node,mat,tag,verts,faces,xf@trans(pos),uv,norm)
def grid(node,mat,tag,n,m,point,xf=I,uv=lambda u,v:(u,v),flip=False):
    # Surface with a UV seam. Supply derivatives so the normal field stays continuous.
    vs=[];ns=[];coords=[];fs=[]
    for j in range(m+1):
        for i in range(n+1):
            u=i/n;v=j/m
            pos=point(u,v)
            a=Vector(point(u+.00005,v))-Vector(point(u-.00005,v))
            b=Vector(point(u,min(1,v+.00005)))-Vector(point(u,max(0,v-.00005)))
            normal=a.cross(b).normalized()
            if flip:normal.negate()
            vs.append(pos);ns.append(normal);coords.append(uv(u,v))
            if i<n and j<m:
                k=i+(n+1)*j;fs.append((k,k+1,k+n+2,k+n+1))
    part(node,mat,tag,vs,fs,xf,coords,ns,flip)
def rings(node,mat,tag,rows,xf=I,flip=False,caps=False,repeat=(1.,1.),wrapped=True):
    n=len(rows[0]);length=len(rows)
    vs=[];ns=[];uv=[];fs=[];w=n+int(wrapped)
    for j,row in enumerate(rows):
        for k in range(w):
            i=k%n
            a=Vector(row[(i+1)%n if wrapped else min(n-1,i+1)])-Vector(row[i-1 if wrapped else max(0,i-1)])
            b=Vector(rows[min(length-1,j+1)][i])-Vector(rows[max(j-1,0)][i])
            ns.append(tuple(a.cross(b).normalized()*(-1 if flip else 1)))
            vs.append(tuple(row[i]));uv.append((k/(w-1)*repeat[0],j/(length-1)*repeat[1]))
            if k<w-1 and j<length-1:
                v=k+w*j;fs.append((v,v+1,v+w+1,v+w))
    if caps:
        fs+=[tuple(range(n-1,-1,-1)),tuple(range((length-1)*w,(length-1)*w+n))]
    part(node,mat,tag,vs,fs,xf,uv,ns,flip)
def pipe(node,mat,tag,path,r,xf=I,n=6,closed=False):
    pts=[Vector(v) for v in path]
    rows=[];perp=None
    for i,p in enumerate(pts):
        axis=(pts[(i+1)%len(pts) if closed else min(i+1,len(pts)-1)]-pts[i-1 if closed else max(0,i-1)]).normalized()
        if perp is None:perp=axis.orthogonal().normalized()
        right=axis.cross(perp).normalized();perp=right.cross(axis).normalized()
        radius=r(i) if callable(r) else r
        rows.append([p+radius*(perp*cos(j*TAU/n)+right*sin(j*TAU/n)) for j in range(n)])
    if closed:rows.append(rows[0])
    rings(node,mat,tag,rows,xf,caps=not closed,repeat=(.09,len(path)*.022))
def lathe(node,mat,tag,profile,xf=I,n=48,caps=True):
    rows=[[(r*cos(TAU*k/n),r*sin(TAU*k/n),z) for k in range(n)] for r,z in profile]
    rings(node,mat,tag,rows,xf,caps=caps)
def circle(node,mat,tag,center,r,t,xf=I,n=60,seg=6):
    rows=[]
    for i in range(seg+1):
        a=TAU*i/seg
        rows.append([((r+t*cos(a))*cos(TAU*k/n),(r+t*cos(a))*sin(TAU*k/n),t*sin(a)) for k in range(n)])
    rings(node,mat,tag,rows,xf@trans(center),repeat=(3,.12))
def cylinder(node,mat,tag,xf,r,length,n=32):
    b=min(length*.23,r*.16,.001)
    z=length/2
    lathe(node,mat,tag,[(r-b*2,-z),(r-b,-z),(r-b*.25,-z+b*.25),(r,-z+b),(r,z-b),(r-b*.25,z-b*.25),(r-b,z),(r-b*2,z)],xf,n)
def extrude(node,mat,tag,polygon,d,bevel,xf=I):
    bm=bmesh.new()
    verts=[bm.verts.new((x,y,0)) for x,y in polygon];face=bm.faces.new(verts)
    result=bmesh.ops.extrude_face_region(bm,geom=[face])
    bmesh.ops.translate(bm,verts=[v for v in result['geom'] if isinstance(v,bmesh.types.BMVert)],vec=Vector((0,0,d)))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
    if bevel:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bevel,segments=3,profile=.5,affect='EDGES',clamp_overlap=True)
    bm.verts.index_update();bm.normal_update()
    verts=[tuple(v.co) for v in bm.verts];faces=[tuple(v.index for v in f.verts) for f in bm.faces]
    part(node,mat,tag,verts,faces,xf)
    bm.free()
# Build controls and hardpoints from local dimensions. Every block gets a mould radius,
# cylindrical parts get a rolled shoulder and buttons retain their moving pivots.
for obj in layout['meshes']:
    node=obj['node'];mat=obj['mat'];xf=decode(obj['m']);op,*v=obj['data']
    if node=='branch' and mat!='label_branch':continue
    label='Control' if node!='shell' else 'Trim'
    if op=='box':
        x,y,z=xf.to_translation();w,h,d,b=v
        if node=='shell' and max(h,w,d)>.4:
            label='Canopy' if y>.1 else 'Side panels' if abs(x-.335)>.6 else 'Interior shell'
        if node=='shell' and abs(w-.069)<.00001 and z<-.5:continue
        if node=='shell' and .05<h<.07 and x>1 and z<-.45:continue
        if node=='consoleFace' and h<.005 and w>.11 and y>.035:mat='vent'
        if node=='consoleFace' and h<.009 and w<.01 and mat=='edge':mat='metal'
        if node=='consoleFace' and z>.008 and h>.005 and w<.03 and mat=='plastic':mat='piping'
        if node=='shell' and y<-.7:mat='carpet'
        if node=='shell' and abs(w-.018)<1e-5 and abs(h-.018)<1e-5:mat='metal'
        if node=='shell' and abs(x-.335)>.625 and abs(y+.228)<.001:mat='card'
        if node=='shell' and .056<d<.075 and .16<h<.21 and abs(y+.331)<.01:mat='dark'
        size=min(w,h,d)
        b=b or min(.0025,size*.22)
        segments=5 if size>.04 else 3 if size>.009 else 2 if size>.002 else 1
        if node=='shell' and mat=='defogger':segments=1
        box(node,mat,label,(0,0,0),(w,h,d),b,xf,segments)
    elif op=='cyl':
        radius,le,steps=v
        cylinder(node,mat,label,xf@rx(-pi/2),radius,le,steps)
    elif op=='tube':
        path,r,n,steps,closed=v
        pipe(node,mat,label,path,r,xf,n,closed)
    elif op=='extrude':
        polygon,d,bevel=v
        extrude(node,mat,label,polygon,d,bevel,xf)
    elif op=='face':
        coords,uv,indices=v
        if mat=='glassMat':
            grid('face',mat,'Curved anti-glare polycarbonate',40,14,
                 lambda u,v:((u-.5)*.381,(v-.5)*.163,.015+.007*(1-(2*u-1)**2)-.001*(2*v-1)**2))
        else:
            vertices=[coords[i:i+3] for i in range(0,len(coords),3)]
            tex=[uv[i:i+2] for i in range(0,len(uv),2)]
            faces=[indices[i:i+3] for i in range(0,len(indices),3)]
            part(node,mat,'Display · '+mat,vertices,faces,xf,tex)
# Hand finished primary surfaces. Rounded-rectangle sections, lofts and periodic splines
# let the padded surfaces swell at the face and tuck underneath the mounting bezel.
def smooth_curve(points,steps=3,closed=False):
    pts=[Vector(p) for p in points]
    out=[]
    for i in range(len(pts) if closed else len(pts)-1):
        a,b,c,d=[pts[j%len(pts) if closed else max(0,min(j,len(pts)-1))] for j in (i-1,i,i+1,i+2)]
        for k in range(steps):
            t=k/steps
            out.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3)))
    if not closed:out.append(points[-1])
    return out
def rounded(x,y,w,h,r,z,n=6):
    out=[]
    for k,(a,b) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
        for j in range(n+1):
            p=(k+j/n)*pi/2
            out.append((x+a*(w*.5-r)+cos(p)*r,y+b*(h*.5-r)+sin(p)*r,z))
    return out
def bezel(node,mat,tag,x,y,w,h,r,z,thickness,depth,xf=I,n=5):
    t=thickness
    profile=[(0,-depth),(.12*t,-depth*.18),(.30*t,-depth*.04),(.54*t,0),(.77*t,-depth*.04),(t,-depth*.22),(t*1.08,-depth)]
    rings(node,mat,tag,[rounded(x,y,w-2*d,h-2*d,max(.0003,r-d),z+k,n) for d,k in profile],xf,repeat=(3,.08))
# Leather steering wheel. A subtly asymmetric section fattens around the thumb rests.
def radial(angle,side,offset=0):
    v=(abs(sin(angle))-.32)/.185
    raised=exp(-v*v)*.00255
    grip=max(0,-sin(side))**3*(.5+.5*cos(angle*44))**1.9*.00235
    seam=.00074*exp(-((side-2.502)/.11)**2)
    r=.172+cos(side)*(.0177+offset+raised*.75-seam)-raised*.4
    z=sin(side)*(.01735+offset+raised-seam)-grip
    return r*cos(angle),r*sin(angle),z
grid('wheel','rim','Palm rests · rear finger recesses',240,30,
     lambda u,v:radial(TAU*u,TAU*v),uv=lambda u,v:(u*6.5,v*.7))
for j,a in enumerate((2.404,2.612)):
    path=[radial(TAU*k/216,a,.00024) for k in range(216)]
    pipe('wheel','piping','Turned seam',path,.00057,n=5,closed=True)
for i in range(184):
    a=i/184*TAU;b=a+TAU/184
    if abs(sin(a))<.084 or (-.94<sin(a)<-.76):continue
    for j in [0,1]:
        aa,bb=(2.383,2.644) if j==0 else (2.644,2.383)
        pts=[radial(a+(b-a)*u,aa+(bb-aa)*u,.00055+sin(u*pi)*(.00074 if j else .00036)) for u in (0,.32,.66,1)]
        pipe('wheel','stitch','Double X saddle stitch',pts,.00035,n=4)
for a in (.56,pi-.56,3.83,TAU-.678):
    pipe('wheel','piping','Leather join', [radial(a+.006*cos(i*TAU/28),i*TAU/28,.00013) for i in range(28)],.00053,n=5,closed=True)
# Four spokes and thumb pads modelled after the non-airbag E34 wheel.
outer=[(0,.043),(.062,.04),(.117,.031),(.158,.022),(.172,.018),(.17,-.015),(.152,-.015),(.118,-.011),(.094,-.013),(.082,-.022),(.078,-.039),(.083,-.075),(.094,-.109),(.103,-.138),(.083,-.153),(.064,-.144),(.055,-.121),(.04,-.102),(.021,-.091),(0,-.09)]
inner=[(0,.039),(.049,.036),(.091,.029),(.131,.02),(.132,-.007),(.126,-.008),(.097,-.007),(.081,-.014),(.069,-.028),(.067,-.046),(.073,-.077),(.083,-.102),(.064,-.114),(.055,-.11),(.035,-.088),(.019,-.08),(0,-.078)]
def crown(vertices,profile,mat,tag):
    contour=smooth_curve((vertices+ [(-x,y) for x,y in reversed(vertices[1:-1])])[::-1],3,True)
    rows=[]
    for scale,z,sag in profile:
        rows.append([(x*scale,y*scale,z-sag*(x*x+y*y)) for x,y in contour])
    rings('wheel',mat,tag,rows,repeat=(3.7,.47),caps=True)
crown(outer,[(.76,-.029,.23),(.955,-.023,.23),(.99,-.017,.235),(1,-.006,.2),(1,.009,.245),(.992,.016,.309),(.973,.02,.324),(.91,.022,.338),(.66,.022,.338),(.28,.022,.338)],'leather','Cast spoke core')
crown(inner,[(1.024,.01,.26),(1.025,.018,.3),(1.012,.024,.36),(.99,.025,.36)],'piping','Horn pad gap')
crown(inner,[(.988,.014,.23),(1,.02,.25),(.995,.024,.27),(.972,.027,.3),(.94,.0285,.3),(.82,.029,.30),(.61,.030,.32),(.4,.0305,.29),(.16,.0308,.28)],'pad','Domed padded boss')
for d in (-1,1):
    for k in range(2):
        mx=trans((d*(.061 if k else .099),-.083 if k else .012,.0278 if k else .0264))@rz(d*(-1.055 if k else -.138))@ry(d*.06)
        box('wheel','piping','Horn contacts',(0,0,-.002),(.045,.015,.006),.0029,mx,4)
        bezel('wheel','leather','Horn button lips',0,0,.046,.016,.004,.00048,.0014,.002,mx)
        for j in range(-3,4):
            for l in range(-1,2):
                lathe('wheel','plastic','Horn grips',[(.00147,-.0002),(.00142,.0012),(.00113,.00184),(.00064,.002)],mx@trans((j*.0056,l*.0038,0)),7)
# Recessed chrome ring, soft black lip and enamel insert
lathe('wheel','piping','Roundel pocket',[(.0283,.028),(.0276,.0305),(.026,.0312),(.023,.0314),(.0212,.0314)],trans((0,-.005,0)),64)
lathe('wheel','chrome','Bright chrome surround',[(.0231,.031),(.0232,.0324),(.02286,.0335),(.0223,.03383),(.02167,.03333)],trans((0,-.005,0)),80,False)
# Die-cut, velvet-fibre air freshener with visible edge, a crimped eye and
# twisted cord. Cut tips in the die are eased to keep a natural silhouette.
tuft=[(0,.0008),(.0024,-.0014),(.0043,-.0059),(.0076,-.0104),(.0083,-.0119),(.0041,-.0112),(.0074,-.0156),(.0118,-.0193),(.012,-.0209),(.0067,-.0199),(.0096,-.0238),(.0154,-.0288),(.0158,-.0304),(.0091,-.0291),(.0126,-.0337),(.0194,-.0391),(.02,-.0409),(.0142,-.04),(.0168,-.0439),(.0228,-.0489),(.0232,-.051),(.0176,-.0502),(.0206,-.055),(.0261,-.0592),(.027,-.061),(.0224,-.0607),(.0265,-.0651),(.03,-.0681),(.0281,-.0692),(.007,-.0669),(.0068,-.0736),(.0055,-.076),(.0,-.076)]
edge=tuft+[(-x,y) for x,y in reversed(tuft[1:-1])]
edge=[(x,y-.063) for x,y in edge]
extrude('branch','green','Felt die cut',edge,.00182,.000124)
pipe('branch','firEdge','Pressed border',[(x*.977,y+.000096,.001872) for x,y in edge],.000193,n=5,closed=True)
cylinder('branch','piping','Eye punch',trans((0,-.0701,.0018)),.00156,.00033,n=22)
circle('branch','metal','Pressed eye',(0,-.0701,.00202),.00176,.000263,n=30)
for d in (-1,1):
    path=smooth_curve([(d*.001,.0,0),(d*.0015,-.016,.0006),(d*.0031,-.043,.00145),(d*.00265,-.065,.0028),(d*.0004,-.0701,.0025),(0,-.0701,.0017)],6)
    for j in [0,1]:
        pipe('branch','thread','Cord twists',[(x+.00025*cos(k*1.97+j*pi),y,z+.00025*sin(k*1.97+j*pi)) for k,(x,y,z) in enumerate(path)],.000259,n=5)
for j in range(4):circle('branch','thread','Twine knot',(0,-.015-j*.00044,0),.0011,.000322,n=17)
for sign in [-1,1]:
    for i in range(4):
        a=.078+i*.0096
        pipe('branch','firInk','Printed veins',[(sign*.0003,-a+.002,.00195),(sign*(.003+.002*i),-a,.00195),(sign*(.006+.003*i),-a-.0003,.00196)],.000248,n=4)
    pipe('branch','firEdge','Paper edge',[(sign*.019,-.121,.00249),(sign*.0216,-.123,.00249),(sign*.0229,-.1224,.00249)],.000215,n=5)
# Additional pointers and live drum windows share the physical dial surface.
def counter(key,x,y,w,h):
    part('face',key,'Odometer · '+key,[(x-w*.5,y-h*.5,.00168),(x+w*.5,y-h*.5,.00168),(x+w*.5,y+h*.5,.00168),(x-w*.5,y+h*.5,.00168)],[(0,1,2,3)],I,[(0,0),(1,0),(1,1),(0,1)])
counter('mileage',-.0595,-.0331,.0411,.01128)
counter('trip',.0591,-.0504,.0534,.0086)
extrude('economy','needleMat','Consumption pointer',[(.0405,.00094),(.0548,.00037),(.0548,-.00037),(.0405,-.00094)],.00028,.000046)
box('economy','rimMat','Needle highlight',(.048,.00011,.00054),(.011,.00037,.00012),.000051,n=2)
# Stamped shaft recesses with a two-piece trip reset pin and rubber boot.
for x in [-.118,.119]:
    xf=trans((x,-.061,.0159))
    lathe('face','piping','Reset boot',[(.005,.0),(.0059,.002),(.0055,.004),(.0036,.0052)],xf,30)
    lathe('face','matte','Reset pin',[(.0026,.005),(.0026,.016),(.0036,.0161),(.00395,.017),(.0036,.0189),(.003,.0194)],xf,32)
    circle('face','metal','Reset ferrule',(x,-.061,.018),.0054,.00029,n=30)
# Dash pad section sweeps from windscreen to the curved passenger fascia.
dash_profile=[(-1.05,-.222),(-1.028,-.174),(-.991,-.16),(-.923,-.157),(-.87,-.160),(-.823,-.166),(-.798,-.175),(-.789,-.189),(-.788,-.207),(-.8,-.236),(-.814,-.299),(-.824,-.389),(-.846,-.429),(-.933,-.437),(-1.019,-.4)]
curve=smooth_curve(dash_profile,3,True)
rows=[]
for i in range(61):
    x=-.413+i*1.51/60
    def smooth(t):
        t=max(0,min(1,t));return t*t*(3-2*t)
    forward=.157*smooth((x-.225)/.36)+.033*smooth((-x-.18)/.21)
    shoulder=.013*exp(-((x-.009)/.225)**2)-.006*exp(-((x-.57)/.36)**2)
    rows.append([(x,y+shoulder-(x-.18)**2*.007,z+forward*smooth((z+1.025)/.209)) for z,y in curve])
# z,y contour is clockwise as projected into X. Ensure the pad faces the cabin.
rings('shell','matte','Dashboard · curved pad',rows,repeat=(3.5,7.31),caps=True,flip=False)
for x in (-.08,.38,.802):
    X=trans((x,-.158+.014*exp(-((x-.009)/.225)**2)-.006*exp(-((x-.57)/.36)**2)-(x-.18)**2*.007,-.93))@rx(-pi/2)
    box('shell','dark','Defroster slots',(0,0,-.009),(.343,.031,.015),.0038,X,3)
    for j in range(4):
        box('shell','plastic','Defroster slots',(0,.006*j-.009,.001),(.328,.0025,.002),.0009,X,1)
for d in [-1,1]:
    path=[(.335+d*(.402+.065*t),-.1585-.007*t,-.967+.04*t) for t in [i/35 for i in range(36)]]
    pipe('shell','dark','Shoulder seam',path,.0008,n=6)
# Arched instrument visor with a rolled lip and deep shadow well.
side=[(-.24,-.081),(-.24,.005),(-.233,.024),(-.199,.051),(-.17,.074),(-.133,.093),(-.083,.101),(0,.105)]
visor=smooth_curve(side+[(-x,y) for x,y in side[-2::-1]],4)
for name,mat,profile in [
 ('One piece visor','plastic',[(-.12,1,-.004),(-.091,1.026,.012),(-.045,1.032,.017),(-.005,1.034,.019),(.034,1.032,.017),(.062,1.022,.013),(.078,1.01,.007),(.081,.995,.003),(.08,.978,0),(.075,.967,-.002)]),
 ('Black velvet liner','dark',[(.076,.965,-.002),(.067,.958,-.004),(.044,.95,-.007),(.012,.944,-.012),(-.03,.925,-.015),(-.06,.91,-.018)])]:
    rows=[[(x*s,y+k,z-.006*(x/.24)**2) for x,y in visor] for z,s,k in profile]
    rings('hood',mat,name,rows,flip=True,repeat=(3.9,.91),wrapped=False)
extrude('hood','dark','Gauge backplate',visor,.025,.001,trans((0,0,-.058)))
pipe('hood','piping','Visor piping',[(x*.986,y+.0005,.0806-.006*(x/.24)**2) for x,y in visor],.00088,n=7)
for x,y,r in [(-.059,.006,.0575),(.059,.006,.0575),(-.148,-.011,.0314),(.148,-.011,.0314)]:
    circle('face','piping','Dial recesses',(x,y,.0028),r,.00148,n=64)
    circle('face','metal','Black nickel bezels',(x,y,.0041),r+.0005,.00049,n=64,seg=5)
for n in ('spd','tach','temp','fuel'):
    circle(n,'metal','Needle cap',(0,0,.0043),.00583,.00044,n=24,seg=4)
# Moulded console wraps around the driver. Keep the plane bearing the legends fixed.
rows=[]
for z,w,h,r,y,x in [(-.18,.338,.31,.038,.007,.01),(-.121,.334,.316,.04,.003,.008),(-.084,.324,.313,.04,.003,.008),(-.045,.312,.296,.032,.005,.009),(-.023,.31,.284,.026,.006,.008),(-.012,.309,.276,.021,.006,.008),(-.006,.304,.266,.017,.004,.008),(-.004,.302,.262,.014,.004,.008)]:
    rows.append(rounded(x,y,w,h,r,z))
rings('consoleFace','matte','Centre fascia',rows,caps=True,repeat=(4.5,.71))
bezel('consoleFace','case','Combined vent frame',.008,.079,.29,.074,.009,.007,.005,.012)
for d in (-1,1):
    bezel('consoleFace','plastic','Vent rib band',.008+d*.069,.079,.124,.062,.004,.012,.002,.014, n=4)
    for i in (-1,1):
        box('consoleFace','grille','Vent edge',(.008+d*.069,.079+i*.0294,.012),(.11,.00076,.0014),.00022,n=1)
bezel('consoleFace','metal','Walnut trim',.008,.029,.291,.03,.005,.005,.0011,.004)
bezel('consoleFace','metal','DIN surround',-.037,-.009,.201,.066,.006,.012,.0021,.01)
bezel('consoleFace','case','Display shroud',-.02,-.005,.148,.036,.004,.0178,.0024,.004)
bezel('consoleFace','case','Clock bezel',.106,-.005,.082,.045,.004,.0128,.0027,.007)
bezel('consoleFace','piping','Heater surround',.011,-.083,.292,.077,.007,.010,.003,.006)
box('consoleFace','controlGlass','Radio window',(-.02,-.005,.0171),(.143,.032,.0006),.00026,n=2)
box('consoleFace','controlGlass','Clock window',(.106,-.005,.0116),(.076,.039,.0009),.00035,n=2)
for node,r,z in [('volume',.016,.009),('fans0',.021,.003),('fans1',.021,.003),('fans2',.021,.003)]:
    circle(node,'metal','Dial edge',(0,0,z+.004),r-.0009,.00085,n=44)
    for j in range(36):
        box(node,'case','Knurled rim',(r,0,z-.0007),(.001,.00148,.006),.0004,rz(j*TAU/36),1)
# Bellows, shifter and joined saddle boot
X=trans((.335,-.47,-.312))@rx(-pi/2)
rows=[]
for j in range(21):
    t=j/20
    row=[]
    for x,y,z in rounded(0,0,.141-.107*t,.17-.132*t,.016,t*.063,9):
        z+=sin(pi*t)*(.0065*sin(t*14.5+3*x+.46*sin(y*50))+.003*sin(6*atan2(y,x)+t))
        k=1+.08*sin(6*atan2(y,x)+t*4)*sin(t*pi)
        row.append((x*k,y*k,z))
    rows.append(row)
rings('shell','leather','Leather gaiter',rows,X,caps=True,repeat=(2.7,.72))
for j in [1,11,21,31]:pipe('shell','piping','Gaiter piping',[row[j] for row in rows],.001,X,n=5)
bezel('shell','metal','Shift boot frame',0,0,.151,.185,.018,.00085,.0026,.005,X)
lathe('shifter','leather','Gear knob',[(.014,.09),(.017,.1),(.021,.112),(.026,.121),(.028,.136),(.0278,.147),(.0262,.155),(.023,.16),(.02,.1622)],rx(-pi/2),44)
circle('shifter','chrome','Knob trim',(0,.162,0),.022,.0009,rx(-pi/2)@trans((0,-.162,.162)),40)
# Convex mirror bodies and outer lip
for node,w,h in [('mirror_rear',.22,.059),('mirror_left',.148,.089),('mirror_right',.158,.097)]:
    rows=[]
    for z,scale,corner in [(-.049,.67,.019),(-.045,.78,.023),(-.038,.87,.021),(-.028,.94,.019),(-.019,.989,.017),(-.011,1,.016),(-.003,1,.014),(.001,.992,.013),(.002,.983,.012)]:
        rows.append(rounded(0,0,(w+.022)*scale,(h+.022)*scale,corner,z,8))
    rings(node,'case','Mirror shell',rows,caps=True,repeat=(2,.36))
    bezel(node,'piping','Rubber edging',0,0,w+.019,h+.016,.014,.006,.0086,.009,n=8)
    if node!='mirror_rear':
        d=1 if node=='mirror_left' else -1
        pipe(node,'case','Mirror base',[(d*.049,-.027,-.019),(d*.069,-.043,-.017),(d*.082,-.059,-.016),(d*.094,-.072,-.011),(d*.108,-.088,-.006)],lambda k:.013+k*.0025,n=18)
        box(node,'piping','Mirror plinth',(d*.102,-.084,-.008),(.045,.038,.089),.016,n=3)
# Padded upholstery, curved seat backs, stitched gussets and integrated shoulder bolsters.
def seat_shell(tag,x,y,z,w,h,d,bend=0):
    X=trans((x,y,z))@rx(pi/2)
    rows=[]
    for t,sw,sd in [(-.503,.84,.71),(-.481,.96,.92),(-.441,1,.983),(-.395,1,1),(-.28,1,1),(-.1,.991,.98),(.125,.973,.969),(.303,.957,.946),(.39,.937,.922),(.446,.895,.823),(.484,.82,.693),(.5,.702,.523),(.501,.15,.2)]:
        rows.append(rounded(0,t*bend*h,w*sw,d*sd,min(d*sd*.42,w*sw*.355),-t*h,5))
    rings('shell','seat',tag,rows,X,flip=True,caps=True,repeat=(6.,2.18))
for d in [-1,1]:
    x=.335+d*.334
    for y,z,w,h,tag in [(-.332,.265,.46,.491,'Front seat'),(-.32,1.165,.62,.46,'Rear seat')]:
        rear=z>1.
        seat_shell(tag+' back',x,y,z,w,h,.136,.155)
        seat_shell(tag+' base',x,-.53,z-.24,w,.18,.522,0)
        seat_shell(tag+' headrest',x,-.063 if rear else .008,z+.049,.255,.145,.143,.145)
        for side in (-1,1):
            n=side*.073
            cylinder('shell','edge','Headrest pillar',trans((x+n,-.078,z+.04))@rx(-pi/2),.006,.112,12)
            seat_shell(tag+' side bolster',x+side*(w/2-.052),y-.016,z-.062,.095,h*.956,.19,.171)
            seat_shell(tag+' thigh support',x+side*(w/2-.051),-.471,z-.215,.106,.128,.5)
            # Wrap front edge and piping around the seat, following the bolster.
            path=smooth_curve([(x+side*(w/2-.046),-.508,z-.193),(x+side*(w/2-.051),-.341,z-.157),(x+side*(w/2-.054),-.198,z-.127),(x+side*(w/2-.059),-.15,z-.109),(x+side*(w/2-.059),-.127,z-.074)],4)
            pipe('shell','piping',tag+' piping',path,.00125,n=6)
        # Quilted centre panel, separated with recessed seams
        for k in range(5):
            cx=x+(k-2)*(w-.183)/5
            seat_shell(tag+' ribbed centres',cx,y-.009,z-.063,(w-.182)/5+.003,h*.84,.076,.154)
        for k in range(4):
            X=x+(k-1.5)*(w-.181)/5
            pipe('shell','piping',tag+' seam',[(X,-.53,z-.128),(X,-.323,z-.101),(X,-.16,z-.073)],.00126,n=5)
        for j in [1,-1]:
            pipe('shell','leather',tag+' headrest seam',smooth_curve([(x+j*.112,-.04+(-.07 if rear else 0),z+.001),(x+j*.094,.034+(-.07 if rear else 0),z+.005),(x+j*.083,.069+(-.07 if rear else 0),z+.046),(x+j*.058,.066+(-.07 if rear else 0),z+.088)]),.00129,n=6)
    # Distinct seam across the shoulder of the door and recessed wire grille speaker
    sx=.335+d*.753
    pipe('shell','piping','Inner sill seal',[(sx-d*.018,-.182,-.768),(sx-d*.018,-.18,-.42),(sx-d*.016,-.18,.24)],.0056,n=8)
    pipe('shell','thread','Door welt',[(sx-d*.068,-.255,-.65),(sx-d*.068,-.255,-.25),(sx-d*.068,-.255,.12)],.00069,n=5)
    X=trans((sx-d*.065,-.489,-.445))@ry(-d*pi/2)
    bezel('shell','case','Door speaker surround',0,0,.227,.148,.025,.003,.006,.009,X)
    box('shell','dark','Speaker pocket',(0,0,-.009),(.223,.143,.02),.008,X,3)
    for k in range(14):
        box('shell','plastic','Speaker slats',(0,(k-6.5)*.0087,.0016),(.188,.0022,.002),.00092,X,1)
    X=trans((sx-d*.071,-.287,-.332))@ry(-d*pi/2)
    bezel('shell','piping','Door handle bezel',0,0,.193,.076,.012,.006,.006,.009,X)
    for j in (-1,1):
        path=[(sx-d*.063,-.263+j*.007,-.679+.926*i/18) for i in range(19)]
        pipe('shell','metal' if j<0 else 'piping','Burr walnut fillet',path,.00126,n=5)
    # Lined A pillar inner clamp & rubber strip
    a=Vector((sx-d*.036,-.182,-.852));b=Vector((sx-d*.106,.228,-.451))
    pipe('shell','dark','A pillar · seal',[a.lerp(b,i/15) for i in range(16)],.00675,n=8)
    pipe('shell','card','A pillar · edge',[a.lerp(b,i/15)+Vector((d*.006,0,.002)) for i in range(16)],.008,n=8)
    box('shell','dark','Side demister',(sx-d*.089,-.192,-.741),(.061,.006,.088),.0025)
    for i in range(5):
        xx=sx-d*(.069+i*.0085)
        pipe('shell','plastic','Side vents',[(xx,-.188,-.773),(xx,-.188,-.713)],.0015,n=5)
    # Front and rear lock pins
    cylinder('shell','edge','Lock pin',trans((sx-d*.024,-.175,.12))@rx(-pi/2),.0035,.039,10)
    cylinder('shell','case','Lock pin grip',trans((sx-d*.024,-.157,.12))@rx(-pi/2),.0054,.014,10)
# Accelerator, clutch, brake and stitched rubber mat with raised pads
for idx,(x,y,z,w,h) in enumerate([(-.122,-.586,-.655,.062,.078),(.017,-.594,-.65,.081,.084),(.126,-.616,-.642,.047,.125)]):
    S=trans((x,y,z))@rx(-.36)
    box('shell','dark','Pedal linkage',(0,.066,-.021),(.017,.163,.013),.003,S)
    box('shell','piping','Pedal pads',(0,0,0),(w,h,.021),.009,S,4)
    for j in range(6):box('shell','plastic','Pedal grooves',(0,(j-2.5)*h*.133,.011),(w*.86,.0038,.003),.001,S,1)
box('shell','carpet','Footwell mat',(-.014,-.681,-.493),(.461,.012,.56),.006,n=3)
for i in range(14):box('shell','dark','Mat ridges',(-.016,-.673,-.553+i*.014),(.321,.003,.005),.0013,n=1)
# Ashtray and tactile trim
box('consoleFace','case','Ashtray',(0,-.141,-.02),(.261,.04,.039),.008,n=3)
box('consoleFace','metal','Ashtray pull',(0,-.131,.001),(.131,.005,.007),.002,n=3)
# Seated driver, visible only when looking down into the footwell.
# The denim is cut in a curved loft, with compression folds at the knees.
for d in (-1,1):
    path=smooth_curve([(d*.118,-.613,-.461,.049),(d*.121,-.592,-.437,.056),(d*.127,-.54,-.374,.061),(d*.133,-.455,-.294,.062),(d*.127,-.391,-.229,.073),(d*.121,-.367,-.171,.076),(d*.106,-.371,-.094,.078),(d*.083,-.37,.01,.083),(d*.076,-.361,.104,.086),(d*.073,-.353,.159,.078)],6)
    rows=[]
    for j,(x,y,z,r) in enumerate(path):
        t=j/(len(path)-1)
        y0,z0=path[max(j-1,0)][1:3];y1,z1=path[min(j+1,len(path)-1)][1:3]
        angle=atan2(y1-y0,z1-z0)
        row=[]
        for k in range(32):
            a=k*TAU/32
            fold=.0018*sin(74*t+6*cos(a)+1.8*d)+.0008*sin(112*t+2.3*sin(a)+.1*d)
            fold+=.0038*exp(-((t-.58)/.22)**2)*cos(62*t+2*cos(a)+2*d)*sin(8*cos(a)+t*11)
            radius=r+fold+.0012*sin(7*a+sin(t*27))
            h=radius*sin(a)*(1+.11*t)
            row.append((x+radius*.92*cos(a),y+h*cos(angle),z-h*sin(angle)))
        rows.append(row)
    rings('shell','denim','Denim trousers',rows,caps=True,repeat=(3.4,4.8))
    for i in (1,15):
        pipe('shell','dark','Leg seams',[r[i] for r in rows],.0013,n=5)
    # Boots at the pedals
    S=trans((.12*d,-.626,-.51))@rx(.265)
    box('shell','dark','Winter boots',(0,.005,0),(.1,.098,.211),.044,S,6)
    box('shell','piping','Boot soles',(0,-.038,0),(.101,.024,.216),.011,S,4)
    for j in range(4):
        pipe('shell','dark','Boot laces',[(-.023,.047,-.057+j*.011),(0,.054,-.052+j*.011),(.023,.047,-.05+j*.011)],.002,S,n=5)
box('shell','denim','Trouser front',(0,-.364,.123),(.29,.156,.185),.067,n=6)
box('shell','dark','Jacket hem',(0,-.243,.145),(.319,.201,.211),.075,n=6)
# Genuine Blender objects, user-editable hierarchy. The mesh exporter consumes geometry
# evaluated after Blender's normals, triangulation and object materials.
allMeshes=[]
for (node,material,title),(verts,faces,uv,norm) in batches.items():
    if not verts:continue
    mesh=bpy.data.meshes.new(title)
    mesh.from_pydata(verts,[],faces,shade_flat=False);mesh.update()
    obj=bpy.data.objects.new(title,mesh);sc.collection.objects.link(obj)
    obj.parent=nodes[node]
    obj['material_key']=material;obj['rig_key']=node
    mesh.materials.append(materials[material])
    # Oblique UV projection prevents smearing on the caps of lofted surfaces.
    if material in ('seat','pad','matte','leather','plastic','dark','carpet','card','wood'):
        if material=='seat' and (title.endswith('base') or 'thigh' in title):
            uv=[(x*6.3+y*1.6,z*5.3+y*3) for x,y,z in verts]
        elif material=='matte' and 'Dashboard' in title:
            uv=[(x*4,y*4.6-z*4.2) for x,y,z in verts]
        elif node=='shell' and material in ('card','wood') and title in ('Trim','Side panels'):
            uv=[(x*4.5+z*2.89,y*4.2-x*.78+z*.18) for x,y,z in verts]
        elif material=='carpet':
            uv=[(x*4.5,z*3.2+y*1.1) for x,y,z in verts]
        elif material=='leather' and 'gaiter' in title:
            uv=[(x*6+y*1.8,z*6+y*1.8) for x,y,z in verts]
        else:
            uv=[(x*4.7+z*1.1,y*5.1-z*2.34) for x,y,z in verts]
    uvl=mesh.uv_layers.new(name='Cabin UV')
    ids=np.empty(len(mesh.loops),dtype=np.int32)
    mesh.loops.foreach_get('vertex_index',ids)
    uvl.data.foreach_set('uv',np.asarray(uv,dtype=np.float32)[ids].ravel())
    mesh.normals_split_custom_set_from_vertices(norm)
    mesh.update();mesh.calc_loop_triangles()
    allMeshes.append(obj)
# Driver camera and studio lighting for opening the native file.
def studio():
    data=bpy.data.cameras.new('Driver view')
    camera=bpy.data.objects.new('Driver view',data)
    sc.collection.objects.link(camera);sc.camera=camera
    camera.rotation_euler=(pi/2-.14,0,0)
    data.clip_start=.009;data.lens=18.;data.sensor_width=36
    sc.render.resolution_x=1440;sc.render.resolution_y=900
    for title,loc,power,color,span in [('Warm lamppost',(-.65,.66,.47),19.,(1,.57,.29),.67),('Window sky',(.74,.85,.42),9.,(.48,.65,1),.85),('Interior bounce',(.01,-.04,.08),1.5,(.85,.86,1),.27)]:
        lt=bpy.data.lights.new(title,'AREA');lt.energy=power;lt.color=color;lt.shape='DISK';lt.size=span
        obj=bpy.data.objects.new(title,lt);sc.collection.objects.link(obj);obj.location=loc
        obj.rotation_euler=(Vector((.04,.46,-.23))-obj.location).to_track_quat('-Z','Y').to_euler()
    sc.world=bpy.data.worlds.new('Winter night')
    sc.world.color=(.021,.031,.044)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active;space.clip_start=.005;space.overlay.show_overlays=False
                space.region_3d.view_perspective='CAMERA';space.shading.color_type='MATERIAL'
    sc.render.engine='CYCLES';sc.cycles.samples=24
studio()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'interior.blend'),compress=True)
# Optimised binary transfer. Use shared vertices, linear signed normal triples, and
# local 16-bit ranges for each mesh, preserving fine edge radii even on tiny switches.
grouped=defaultdict(list)
depsgraph=bpy.context.evaluated_depsgraph_get()
for obj in allMeshes:
    mesh=obj.evaluated_get(depsgraph).data
    mesh.calc_loop_triangles()
    n=len(mesh.vertices)
    pos=np.empty(n*3,np.float32);mesh.vertices.foreach_get('co',pos)
    norm=np.empty(len(mesh.loops)*3,np.float32);mesh.corner_normals.foreach_get('vector',norm)
    tex=np.empty(len(mesh.loops)*2,np.float32);mesh.uv_layers.active.data.foreach_get('uv',tex)
    # All geometry has explicit split vertices at UV boundaries
    ids=np.empty(len(mesh.loops),np.int32);mesh.loops.foreach_get('vertex_index',ids)
    normals=np.zeros((n,3),np.float32);normals[ids]=norm.reshape((-1,3))
    uv=np.zeros((n,2),np.float32);uv[ids]=tex.reshape((-1,2))
    indices=np.empty(len(mesh.loop_triangles)*3,np.int32);mesh.loop_triangles.foreach_get('vertices',indices)
    assert np.isfinite(normals).all() and np.isfinite(pos).all()
    grouped[obj['rig_key'],obj['material_key']].append((pos.reshape((-1,3)),normals,uv,indices))
payload=bytearray();metadata=[]
for (key,mat),chunks in grouped.items():
    p=np.concatenate([a[0] for a in chunks])
    q=np.concatenate([a[1] for a in chunks])
    uv=np.concatenate([a[2] for a in chunks]);base=0;indices=[]
    for a,b,c,d in chunks:indices.append(d+base);base+=len(a)
    indices=np.concatenate(indices);assert base<65536
    lo=p.min(axis=0);hi=p.max(axis=0)
    dv=np.maximum(hi-lo,1e-7)
    for arr in [np.rint((p-lo)*65535/dv).astype('<u2'),np.rint(q*127).astype('i1'),np.rint(uv*4096).clip(-32768,32767).astype('<i2'),indices.astype('<u2')]:
        if len(payload)%2:payload.append(0)
        payload.extend(arr.tobytes())
    metadata.append([key,mat,base,len(indices),*lo.tolist(),*dv.tolist()])
for key,m in layout['materials'].items():
    if key in ('clockMat','lcdMat','readout'):m.pop('png',None)
bundle=dict(nodes=layout['nodes'],targets=layout['targets'],meshes=metadata,materials=layout['materials'],data=base64.b64encode(zlib.compress(payload,9)).decode())
out=ROOT/'cabin-data.js'
out.write_text('// E34 geometry exported from interior.blend\nexport default '+json.dumps(bundle,separators=(',',':'))+';\n')
print('interior',len(allMeshes),'mesh objects',sum(x[3] for x in metadata)//3,'triangles',len(metadata),'batches',out.stat().st_size,'bytes')
