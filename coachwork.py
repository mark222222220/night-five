"""Model the two additional saloons. Blender 5, game axes X right, Y up, Z rear."""
import bpy,math,base64,struct,json,zlib
from mathutils import Vector
from math import sin,cos,pi,sqrt
from pathlib import Path
D=Path(__file__).parent
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
paint=(1,0x596373);chrome=(2,0xdedede);dark=(0,0x101419);rubber=(0,0x23252b)
seats=(15,0x392f2a);steel=(19,0xa7aab0);black=(0,0x07090b);tire=(16,0x202126)
glass=(3,0x274159);window=(13,0x283942)
head=(10,0xc0c8ce);signal=(6,0xc66213);tail=(8,0xb91713);stop=(9,0xc00d06);reverse=(10,0xddd8cd)
turn=(7,0xf78310);tag=(11,0xf0f0f0);trim=(28,0x7d8590)
def grid(mat,rows,wrap=False,closed=False,flat=False):
 layer=2 if rolling else int(mat in [glass,window])
 pts,faces,slots,smoothing=parts[layer]
 index=len(pts);n=len(rows);m=len(rows[0])
 pts.extend((x,z,y) for row in rows for x,y,z in row)
 for j in range(n-1+closed):
  for i in range(m-1+wrap):
   k=(i+1)%m; a=index+j*m;b=index+((j+1)%n)*m
   faces.append((a+i,a+k,b+k,b+i));slots.append(mat);smoothing.append(not flat)
def box(mat,x,y,z,w,h,d,r=0,A=0):
 # The bevel meets every face tangentially. Duplicate normals along flat caps.
 half=[w/2,h/2,d/2]
 r=min(r,min(half)*.98)
 def vertex(p):
  if r:
   mid=[max(-s+r,min(s-r,v)) for v,s in zip(p,half)]
   p=Vector(mid)+(Vector(p)-Vector(mid)).normalized()*r
  a,b,c=p
  return (x+a*cos(A)-b*sin(A),y+a*sin(A)+b*cos(A),z+c)
 for k in range(3):
  u=(k+1)%3;v=(k+2)%3
  for s in (-1,1):
   rows=[]
   for b in ([-half[v],-half[v]+r,half[v]-r,half[v]] if r else [-half[v],half[v]]):
    row=[]
    for a in ([-half[u],-half[u]+r,half[u]-r,half[u]] if r else [-half[u],half[u]]):
     p=[0]*3;p[k]=s*half[k];p[u]=a;p[v]=b
     row.append(vertex(p))
    rows.append(row)
   grid(mat,rows,flat=not r)
def tube(mat,path,r=.006,n=7):
 rows=[];prev=None
 for i,p in enumerate(path):
  v=(Vector(path[min(len(path)-1,i+1)])-Vector(path[max(0,i-1)])).normalized()
  ref=prev if prev is not None else (Vector((1,0,0)) if abs(v.x)<.84 else Vector((0,1,0)))
  a=v.cross(ref).normalized();b=a.cross(v).normalized();prev=b
  rows.append([Vector(p)+r*(a*cos(j*2*pi/n)+b*sin(j*2*pi/n)) for j in range(n)])
 grid(mat,rows,True)
def badge(cx,cy,cz,r,merc):
 if merc:
  tube(chrome,[(cx+r*sin(j*pi/20),cy+r*cos(j*pi/20),cz)for j in range(41)],r*.082)
  for j in range(3):
   a=j*2*pi/3
   tube(chrome,[(cx,cy,cz),(cx+r*sin(a),cy+r*cos(a),cz)],r*.098)
 else:
  box(chrome,cx,cy,cz,r*1.1,r*1.56,.012,.005)
  box((0,0x96220c),cx,cy,cz-.007,r*.88,r*1.37,.004)
  tube(chrome,[(cx+.008,cy+.014,cz-.011),(cx-.006,cy+.006,cz-.011),(cx+.009,cy-.005,cz-.011),(cx-.012,cy-.008,cz-.011)],.003)
def car(merc):
 global parts,rolling
 parts=[([],[],[],[]) for j in range(3)];rolling=False
 W,F,R,H,B,A,T,rad=(.943,2.38,2.565,1.486,.903,1.52,.782,.334) if merc else (.805,1.91,1.982,1.406,.863,1.212,.68,.294)
 z0,z1,z2,z3=(-1.12,-.16,.951,1.82) if merc else (-.83,-.264,.935,1.52)
 def wide(z):
  t=max(0,(abs(z-.05)-(R-.47))/.46)
  return W-.102*t**2-(.017 if merc else .007)*((z-.1)/R)**2
 def belt(z):return B+(.036 if merc else .012)*z-.044*max(0,(-z-1.42)/(F-1.42))**2
 def wall(z,y):return wide(z)-.022*((y-.589)/.36)**2
 def ylow(z):
  dz=min(abs(z-A),abs(z+A));r=rad+.057
  if dz>r+.025:return .182
  return .172+.14*min(1,(r+.025-dz)/.025)+sqrt(max(0,r*r-dz*dz))
 steps=sorted(set([-F+(F+R)*i/136 for i in range(137)]+[d*A+j*(rad+.057+.024*(abs(j)>1)) for d in (-1,1) for j in (-1.001,-1,1,1.001)]))
 # Continuous crowned body, rolled shoulders, cut wheel openings, return lips.
 for side in (-1,1):
  surfaces=[[],[],[]]
  for z in steps:
   w=wide(z);b=belt(z);lo=ylow(z)
   shoulder=.055 if merc else .029
   surfaces[0].append([(side*(w-shoulder-.019)*v,b+.029-.036*v*v,z) for v in (0,.26,.56,.8,1)]+[(side*(w-shoulder*.52-.017),b-.014,z),(side*(w-.023),b-.034,z)])
   heights=[b-.034,b-.056,b-.063,b-.078]
   heights.extend([b-.079+(lo-b+.079)*j/6 for j in range(7)])
   surfaces[1].append([(side*(wall(z,h)+(.003 if i==1 else 0)),h,z) for i,h in enumerate(heights)])
   surfaces[2].append([(side*(wall(z,lo)-k),lo+.025*k,z)for k in (0,.29)])
  for i,m in enumerate([paint,paint,black]):grid(m,surfaces[i])
  for d in [-1,1]:
   path=[]
   for i in range(41):
    a=pi*i/40;z=d*A+(rad+.06)*cos(a);h=.314+(rad+.06)*sin(a)
    path.append((side*(wall(z,h)+.005),h,z))
   tube(paint,path,.016 if merc else .011)
   grid(black,[[(side*(abs(x)-k),y-.012,z) for k in (.02,.32)] for x,y,z in path])
  for z in (-.88 if merc else -.7,.381 if merc else .268,1.34 if merc else 1.06):
   line=[]
   for i in range(24):
    f=i/23;zz=z-max(f-.29,0)**2*(.64 if z>.6 else .035)
    h=belt(z)-.601*f
    if h>ylow(zz):line.append((side*(wall(zz,h)+.002),h,zz))
   tube(black,line,.0045)
  for z in ([.207,1.118]if merc else [.122,.881]):
   y=belt(z)-.142
   box(dark,side*(wall(z,y)+.006),y,z,.028,.056,.203,.013)
   box(chrome,side*(wall(z,y)+.022),y+.008,z,.023,.024,.169,.009)
  for d0,d1 in [(-F+.15,-A-rad-.07),(-A+rad+.063,A-rad-.063),(A+rad+.065,R-.16)]:
   if d0>d1:continue
   for y,thick,mat in ([(.37,.236,trim),(.482,.024,dark),(.494,.012,chrome),(.21,.068,trim)] if merc else [(.447,.038,rubber),(.455,.009,chrome),(.206,.035,black)]):
    box(mat,side*(W-.009),y,(d0+d1)/2,.046,thick,d1-d0,min(.018,thick*.3))
  tube(chrome if not merc else paint,[(side*(wall(z,belt(z)-.06)+.004),belt(z)-.06,z)for z in steps[5:-5]],.005)
 box(black,0,.235,.03,1.24,.13,R+F-.19)
 # Pillars, recessed side glass with rain gutters and window seals
 top=W-(.233 if merc else .185);base=W-.086
 for side in (-1,1):
  def pt(z,v,off=0):return (side*(base+(top-base)*v+.032*sin(pi*v)+off),belt(z)+.014+v*(H-.062-belt(z)),z)
  for za,zb,zc,zd,mat in [(z0,z0+.083,z1,z1+.067,paint),(z0+.083,.296,z1+.067,.327,window),(.296,.377,.327,.396,dark if merc else paint),(.377,z3-.36,.396,z2-.086,glass),(z3-.36,z3,z2-.086,z2,paint)]:
   rows=[]
   for i in range(10):
    v=i/9;left=za+(zc-za)*v;right=zb+(zd-zb)*v
    rows.append([pt(left+(right-left)*j/8,v) for j in range(9)])
   grid(mat,rows)
   if mat in (window,glass):
    for line in (rows[0],rows[-1],[r[0] for r in rows],[r[-1] for r in rows]):tube(dark,line,.013)
    if mat==glass:tube(dark,[r[6] for r in rows],.009)
  for z,v in ((z0,0),(z1,1)):
   end=z3 if not v else z2
   tube(chrome,[pt(z+(end-z)*i/20,v,.004)for i in range(21)],.01)
  tube(chrome,[pt(z0+(z1-z0)*i/16,i/16,.008)for i in range(17)],.008)
  mx=side*(W+.073);mz=z0+.305
  box(dark,side*(W-.022),B+.082,mz,.221,.048,.128,.021)
  box(paint if merc else dark,mx,B+.113,mz,.211,.116,.151,.052)
  box((17,0x9caabb),mx,B+.115,mz+.076,.176,.087,.011,.005)
  # Upholstered seats, headrests and steering column
  for z in (.234,.99):
   for y,w,h,depth in [(.766,.507,.507,.145),(1.113,.268,.192,.129)]:
    box(seats,side*.353,y,z,w,h,depth,.052)
  box(dark,side*.353,.962,.245,.178,.085,.081,.027)
 box(dark,0,B-.041,z0+.203,W*1.67,.147,.45,.048)
 for front,start,end,sign in [(True,z0,z1,-1),(False,z3,z2,1)]:
  rows=[]
  for i in range(13):
   v=i/12;z=start+(end-start)*v
   rows.append([(t*(base+(top-base)*v+.032*sin(pi*v)),pt(z,v)[1]+(.021+.029*v)*(1-t*t),z+sign*.068*(1-t*t)) for t in (j/14 for j in range(-14,15))])
  grid(glass,rows)
  # Join the top seam to the crowned roof.
  grid(paint,[rows[-1],[(t*top,H-.011-.048*t*t,end+sign*.068*(1-t*t)) for t in (j/14 for j in range(-14,15))]])
  for row in (rows[0],rows[-1],[line[0]for line in rows],[line[-1] for line in rows]):tube(rubber,row,.014)
  if front:
   for x in [-.64,.01]:tube(dark,[(x+.55*k/10,B+.072-.018*k/10,z0-.072+.044*k/10)for k in range(11)],.009)
 # Radiused roof
 rows=[]
 for i in range(21):
  v=i/20;z=z1+(z2-z1)*v
  rows.append([(top*t,H-.011-.048*t*t+.016*sin(pi*v),z+.068*(2*v-1)*(1-t*t))for t in (j/14 for j in range(-14,15))])
 grid(paint,rows)

 # Front and rear valances, inset bump strips, sill returns and plate recesses.
 for side,z in [(-1,-F),(1,R)]:
  w=wide(z);b=belt(z)
  box(paint,0,(b+.16)*.5,z-side*.041,w*2-.033,b-.147,.103,.047)
  box(trim if merc else chrome,0,.373,z,2*W-.022,.269 if merc else .097,.204,.043)
  box(rubber,0,.397,z+side*.093,2*W-.105,.055,.038,.015)
  for sign in (-1,1):
   box(trim if merc else chrome,sign*(W-.043),.373,z-side*.137,.099,.265 if merc else .093,.443,.042)
   box(rubber,sign*W,.398,z-side*.13,.021,.048,.347,.009)
   if not merc:
    box(chrome,sign*.489,.381,z+side*.107,.068,.186,.078,.031)
    box(black,sign*.489,.391,z+side*.141,.048,.171,.035,.017)
  y=.39 if side<0 else .662 if merc else .581
  depth=.128 if side<0 else .035
  box(dark,0,y,z+side*(depth-.015),.552,.143,.031,.011)
  box(tag,0,y,z+side*depth,.514,.112,.005)
  if side>0:
   box(chrome,0,y+.085,z+.043,.538,.018,.032,.006)
   if merc:badge(0,.847,R+.033,.045,True)
   else:box(chrome,.531,.768,R+.019,.179,.025,.01)
   for i in [-1,1]:
    pipe=[(-.52+i*.046,.195,R-.304),(-.52+i*.046,.165,R+.08)]
    tube(steel,pipe,.038,24)
    tube(black,[(x,y,z+.004)for x,y,z in pipe],.029,24)
    box(black,-.52+i*.046,.165,R+.075,.048,.048,.008,.003)
   continue
  for i in [-1,1]:
   box(dark,i*.426,.264,z-.093,.242,.051,.035,.017)
   if merc:box(head,i*.654,.288,z-.094,.22,.07,.029,.012)
 if merc:
  box(chrome,0,.639,-F-.023,.831,.312,.105,.043)
  box(black,0,.639,-F-.074,.767,.257,.025,.011)
  for i in range(-19,20):box(steel,.019*i,.639,-F-.09,.003,.242,.008)
  for j in range(-4,5):box(chrome,0,.639+j*.026,-F-.097,.748,.006,.009)
  box(chrome,0,.639,-F-.098,.012,.245,.012)
  tube(chrome,[(0,.79,-F+.046),(0,.88,-F+.049)],.009)
  badge(0,.921,-F+.049,.045,True)
  for i in [-1,1]:
   box(dark,i*.659,.627,-F-.017,.48,.247,.057,.024)
   box(head,i*.612,.626,-F-.047,.372,.213,.04,.019)
   box(signal,i*.848,.627,-F-.032,.094,.21,.057,.022)
   for j in range(13):box((0,0x64636a),i*(.442+j*.028),.63,-F-.068,.002,.171,.004)
   box(paint,i*.617,.513,-F-.068,.34,.018,.025,.009)
   tube(dark,[(i*.529,.511,-F-.084),(i*.513,.556,-F-.082),(i*.741,.547,-F-.081)],.005)
   box(dark,i*.617,.705,R+.011,.49,.263,.058,.027)
   for j in range(6):
    mat=[tail,stop,tail,reverse,turn,stop][j]
    box(mat,i*.614,.601+.042*j,R+.041,.47,.038,.029,.012)
   for row in range(6):
    grid([tail,stop,tail,reverse,turn,stop][row],[
     [(i*(wall(z,y)+.006),y,z)for z in [R-.225+.225*j/8 for j in range(9)]]for y in (.586+.04*row,.62+.04*row)])
   for row in range(6):
    grid([tail,stop,tail,reverse,turn,stop][row],[
     [(i*x,y,z)for x,z in [(wall(R,y)+.006,R),(.858,R+.024),(.831,R+.049)]]for y in (.586+.04*row,.62+.04*row)])
   tube(dark,[(i*(.447+.17*v),.789+.139*v,-F+1.273*v) for v in [j/24 for j in range(25)]],.004)
 else:
  box(chrome,0,.627,-F-.032,1.527,.264,.052,.025)
  box(black,0,.627,-F-.062,1.492,.237,.033,.014)
  for j in range(-5,6):box(chrome,0,.627+j*.019,-F-.081,1.07,.006,.009)
  for j in range(-11,12):box(steel,j*.043,.627,-F-.08,.005,.207,.007)
  badge(0,.625,-F-.104,.044,False)
  for sign in (-1,1):
   x=sign*.616
   # Round sealed-beam lamps with layered bezels, reflectors and turn signals.
   for mat,steps2 in [(chrome,[(.127,.053),(.124,.08),(.114,.1),(.101,.104)]),(dark,[(.104,.097),(.098,.101),(.094,.094)]),(head,[(.095,.097),(.086,.105),(.053,.118),(.0001,.122)])]:
    grid(mat,[[(x+rad2*cos(j*pi/24),.629+rad2*sin(j*pi/24),-F-z)for j in range(48)] for rad2,z in steps2],True)
   box(chrome,x,.475,-F-.036,.183,.053,.054,.021)
   box(signal,x,.474,-F-.061,.159,.039,.037,.015)
   box(signal,sign*(W-.003),.657,-F+.206,.024,.035,.169,.012)
   box(chrome,sign*.545,.592,R+.025,.342,.166,.057,.021)
   box(dark,sign*.545,.592,R+.052,.318,.142,.025,.01)
   box(stop,sign*.478,.593,R+.067,.163,.122,.025,.01)
   box(tail,sign*.627,.593,R+.069,.122,.127,.025,.011)
   box(turn,sign*.627,.629,R+.082,.11,.041,.018,.007)
   box(reverse,sign*.479,.561,R+.082,.144,.031,.016,.006)
   for j in range(7):
    v=.235+j*.038;z=1.32-.46*v
    tube(black,[(sign*(base+(top-base)*v+.032*sin(pi*v)+.002),belt(z)+.014+v*(H-.062-belt(z)),z+k) for k in (-.033,.056)],.005)
   tube(dark,[(sign*(.558+.081*v),.803+.075*v,-F+1.03*v) for v in [j/24 for j in range(25)]],.003)
 # Lathed tyre, tread blocks, polished bead, deep steel dish, hub and lug nuts
 rolling=True
 def lathe(mat,profile,n=56):
  grid(mat,[[(x,r*cos(j*2*pi/n),r*sin(j*2*pi/n))for j in range(n)]for x,r in profile],True)
 w=.114 if merc else .089;rim=.212 if merc else .169
 lathe(tire,[(-w*.8,rim),(-w,rad-.061),(-w*.91,rad-.017),(-w*.74,rad-.003),(-w*.56,rad),(.56*w,rad),(.74*w,rad-.003),(.91*w,rad-.017),(w,rad-.061),(.82*w,rim)])
 for i in (-.58,-.22,.22,.58):lathe(black,[(i*w-.003,rad),(i*w+.003,rad+.0005)])
 for d in (-1,1):
  lathe(steel,[(0,rim*.9),(d*w*.87,rim),(d*w*.95,rim-.005),(d*w*.83,rim-.022),(d*w*.6,rim-.028),(d*w*.64,.0001)])
 lathe(chrome,[(w*.89,rim-.005),(w*.95,rim),(w*.88,rim+.006)])
 lathe(steel if merc else chrome,[(w*.66,rim*.85),(w*.8,rim*.8),(w*.86,rim*.64),(w*1.04,rim*.55),(w*1.16,rim*.32),(w*1.18,.0001)])
 for k in range(8 if merc else 12):
  a=k*pi/(4 if merc else 6)
  grid(dark,[[(w*.84,(rim*.727+r*cos(j*pi/8))*cos(a)-sin(a)*1.62*r*sin(j*pi/8),(rim*.727+r*cos(j*pi/8))*sin(a)+cos(a)*1.62*r*sin(j*pi/8))for j in range(16)]for r in [.0001,.021 if merc else .012]],True)
 if merc:
  for i in range(5):tube(black,[(x,.067*cos(i*pi*.4),.067*sin(i*pi*.4))for x in (.12,.136)],.009)
  for i in range(3):tube(dark,[(.136,0,0),(.137,.042*cos(i*2*pi/3),.042*sin(i*2*pi/3))],.003)
 return (T,rad,A)

def build(merc):
 track,radius,axle=car(merc)
 name='S 500 W140' if merc else 'ВАЗ-2101'
 meshes=[]
 collection=bpy.data.collections.new(name)
 bpy.context.scene.collection.children.link(collection)
 for k,(vs,faces,slots,smoothing) in enumerate(parts):
  title=name+[' • Кузов',' • Стёкла',' • Колесо'][k]
  geo=bpy.data.meshes.new(title);geo.from_pydata(vs,[],faces)
  mats={}
  for i,(tagid,color) in enumerate(slots):
   if (tagid,color) not in mats:
    m=bpy.data.materials.new(str(tagid)+' '+hex(color))
    m.diffuse_color=tuple((((color>>j)&255)/255)**2.2 for j in (16,8,0))+(.55 if k==1 else 1.,)
    m.metallic=.9 if tagid in (1,2,19) else .08
    m.roughness=.21 if tagid in (1,2,3) else .46
    mats[tagid,color]=len(geo.materials);geo.materials.append(m)
   geo.polygons[i].material_index=mats[tagid,color];geo.polygons[i].use_smooth=smoothing[i]
  geo.update();geo.calc_loop_triangles()
  data=bytearray();idx=bytearray();lookup={}
  for tri in geo.loop_triangles:
   id=tri.polygon_index;key,color=slots[id];rgb=[(color>>i)&255 for i in (16,8,0)]
   for vi in tri.vertices:
    v=geo.vertices[vi];x,z,y=v.co
    nx,nz,ny=v.normal if smoothing[id] else geo.polygons[id].normal
    uv=(.5-x/.514 if z<0 else x/.514+.5,(y-(.39 if z<0 else (.662 if merc else .581)))/.112+.5) if key==11 else (x*3.1%1,y*5.7%1)
    item=struct.pack('<hhhbbbBBBBHH',*[round(j*10000)for j in (x,y,z)],*[round(j*127)for j in (nx,ny,nz)],*rgb,key,*[max(0,min(65535,round(t*65535)))for t in uv])
    if item not in lookup:lookup[item]=len(lookup);data.extend(item)
    idx.extend(struct.pack('<H',lookup[item]))
  print(title,len(lookup),len(idx)//6)
  meshes.append([len(lookup),base64.b64encode(zlib.compress(data+idx,9)).decode()])
  for side,end in ([(i,j)for i in [-1,1]for j in [-1,1]]if k==2 else [(0,0)]):
   obj=bpy.data.objects.new(title,geo);collection.objects.link(obj)
   obj.location=((1.56 if merc else -1.56)+side*track,end*axle,radius if k==2 else 0)
   if side<0:obj.scale.x=-1
 return meshes
(D/'fleet.js').write_text('export default '+json.dumps([build(False),build(True)],separators=(',',':'))+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(D.parent/'Fleet.blend'))
