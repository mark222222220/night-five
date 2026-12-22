"""Create close-up driving gloves with gesture shape keys, leather and woven fabric.
Run in Blender 5 in background mode. Local modelling dimensions below are mm.
"""
import bpy, numpy as np, math, pathlib, base64, zlib, json, random
from math import sin,cos,sqrt,atan2,exp,pi,acos
from mathutils import Vector
P=pathlib.Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.name='E34 | Hands & steering rig'
sc.unit_settings.system='METRIC';sc.unit_settings.length_unit='MILLIMETERS'
sc.render.engine='CYCLES'
sc.render.resolution_x=1440;sc.render.resolution_y=900
sc.render.resolution_percentage=100
sc.cycles.samples=12
rng=np.random.default_rng(47077)
random.seed(731)
tau=2*pi
def pack(a):
    return base64.b64encode(zlib.compress(a.tobytes(),5)).decode('ascii')
def clamp(x,a=0,b=1):return max(a,min(x,b))
def smooth(x):
    x=clamp(x);return x*x*(3.-2*x)
def bell(x,s=1):return exp(-((x/s)**2))
def sgnpow(x,p):return math.copysign(abs(x)**p,x)
def vec(p):return Vector(p)
def mix(a,b,t):return a+(b-a)*t
def spline(rows,t):
    q=clamp(t)*(len(rows)-1)
    i=min(len(rows)-2,int(q))
    a,b,c,d=rows[max(i-1,0)],rows[i],rows[i+1],rows[min(i+2,len(rows)-1)]
    f=q-i;f2=f*f;f3=f2*f
    return tuple(y+.5*((z-x)*f+(2*x-5*y+4*z-w)*f2+(3*(y-z)+w-x)*f3) for x,y,z,w in zip(a,b,c,d))
def periodic(n,k):
    g=rng.standard_normal((k,k))
    i,j=np.indices((n,n))*k/n
    x,y=np.floor(i).astype(int),np.floor(j).astype(int)
    u,v=i-x,j-y
    u=u*u*(3-2*u);v=v*v*(3-2*v)
    return mix(mix(g[x,y],g[(x+1)%k,y],u),mix(g[x,(y+1)%k],g[(x+1)%k,(y+1)%k],u),v)
def leather(n,k):
    yy,xx=np.indices((n,n))*k/n
    yy+=periodic(n,k)*.067;xx+=periodic(n,k)*.062
    iy,ix=yy.astype(int),xx.astype(int)
    sites=rng.uniform(.01,.99,(k,k,2))
    d1=np.full((n,n),100.);d2=d1.copy()
    for i in (-1,0,1):
        for j in (-1,0,1):
            cy,cx=iy+i,ix+j
            center=sites[cy%k,cx%k]
            d=(cy+center[:,:,0]-yy)**2+(cx+center[:,:,1]-xx)**2
            d2=np.minimum(d2,np.maximum(d1,d));d1=np.minimum(d1,d)
    return np.tanh((np.sqrt(d2)-np.sqrt(d1))*6)
def textile(n,isLeather):
    y,x=np.indices((n,n))/n
    grain=rng.standard_normal((n,n))
    if isLeather:
        height=.63*leather(n,43)+.23*leather(n,74)+.037*grain+.064*periodic(n,11)
        local=.065*periodic(n,6)
        bright=.61+height*.29+local+grain*.032
        rough=.67-height*.19+grain*.029+local*.56
        strength=1.36
    else:
        # Broken twill weave, alternate over/under crossings, fine loose fibres.
        a=np.sin
        weft=np.cos(2*pi*64*x+.31*periodic(n,14))
        warp=np.cos(2*pi*64*y+.27*periodic(n,11))
        weave=np.tanh(2*a(2*pi*(16*x+16*y)))
        height=.35*(weft+warp)+.22*weave*(weft-warp)+.066*grain
        bright=.81+.27*height+grain*.052
        rough=.8-height*.083
        strength=.59
    dx=(np.roll(height,1,0)-np.roll(height,-1,0))*strength
    dy=(np.roll(height,1,1)-np.roll(height,-1,1))*strength
    inv=1/np.sqrt(1+dx*dx+dy*dy)
    normal=np.stack([dy*inv,dx*inv,inv],axis=2)*.5+.5
    data=np.stack([bright,rough,normal[:,:,0],normal[:,:,1]],axis=2)
    return (np.clip(data,0,1)*255+.5).astype(np.uint8),normal
def image(name,data):
    n=data.shape[0]
    img=bpy.data.images.new(name,width=n,height=n,alpha=False,float_buffer=False)
    img.colorspace_settings.name='Non-Color'
    px=np.ones((n,n,4),np.float32);px[:,:,:3]=data
    img.pixels.foreach_set(px.reshape(-1));img.update();img.pack()
    return img
skin={}
maps=[]
for label,n in [('Nappa',384),('Twill',256)]:
    tex,nm=textile(n,label=='Nappa')
    maps.append([n,pack(tex)])
    skin[label]=(image(label+' | Reflectance',tex[:,:,0:1]/255),image(label+' | Roughness',tex[:,:,1:2]/255),image(label+' | Grain normal',nm))
def material(name,label=None,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True
    tree=m.node_tree;nt=tree.nodes;links=tree.links
    bsdf=nt.get('Principled BSDF')
    bsdf.inputs['Metallic'].default_value=metal
    bsdf.inputs['Roughness'].default_value=.39 if metal else .67
    v=nt.new('ShaderNodeVertexColor');v.layer_name='Dye';v.location=(-620,490)
    if label:
        textures=[]
        for j,img in enumerate(skin[label]):
            tex=nt.new('ShaderNodeTexImage');tex.image=img;tex.location=(-660,220-j*310)
            textures.append(tex.outputs[0])
        mix=nt.new('ShaderNodeMixRGB');mix.location=(-235,311);mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1
        links.new(v.outputs[0],mix.inputs[1]);links.new(textures[0],mix.inputs[2])
        links.new(mix.outputs[0],bsdf.inputs['Base Color'])
        links.new(textures[1],bsdf.inputs['Roughness'])
        normal=nt.new('ShaderNodeNormalMap');normal.location=(-265,-356)
        links.new(textures[2],normal.inputs['Color']);links.new(normal.outputs[0],bsdf.inputs['Normal'])
    else:links.new(v.outputs[0],bsdf.inputs['Base Color'])
    return m
mats=[material('01 | Worn graphite leather','Nappa'),material('02 | Indigo weave','Twill'),material('03 | Waxed linen'),material('04 | Smoked nickel',metal=.74)]
def lin(a):
    return a/12.92 if a<.04045 else ((a+.055)/1.055)**2.4
def dye(color):
    return tuple(lin(x/255) for x in color)
def tint(color,k):return tuple(c*k for c in color)
glove=dye((72,68,69));reinforcement=dye((59,57,57))
piping=dye((44,40,41));thread=dye((143,133,117));softThread=dye((105,98,88))
cuff=dye((45,46,53));jacket=dye((48,53,64));lining=dye((26,30,34))
parts=[]
class Part:
    def __init__(self,name,mat,morph=0,sleeve=False):
        self.name=name;self.mat=mat;self.sleeve=sleeve;self.morph=morph
        self.pts=[[] for j in range(1+morph)]
        self.uv=[];self.colors=[];self.faces=[];self.joins=[]
        parts.append(self)
    def grid(self,n,k,ev,sx,sy,closed=True):
        # v axis goes along a limb, u runs around its cross section.
        base=len(self.uv)
        for j in range(k+1):
            t=j/k
            for i in range(n+1):
                s=i/n
                for pose,a in enumerate(self.pts):
                    p,color=ev(t,s,pose)
                    a.append(tuple(p))
                    if pose==0:
                        self.uv.append((s*sx,t*sy));self.colors.append(color)
                if j and i:
                    v=base+j*(n+1)+i
                    self.faces.extend(((v-n-2,v-1,v),(v-n-2,v,v-n-1)))
            if closed:self.joins.append((base+j*(n+1),base+j*(n+1)+n))
    def tube(self,points,r,color,n=6,guide=(.3,.8,.2)):
        # Parallel transport along a stitched seam prevents sudden flips.
        if isinstance(points[0],Vector):points=[points]*(1+self.morph)
        frames=[]
        for curve in points:
            frame=[];u=Vector(guide)
            for j,p in enumerate(curve):
                d=(curve[min(len(curve)-1,j+1)]-curve[max(0,j-1)]).normalized()
                if abs(u.normalized().dot(d))>.97:u=d.orthogonal()
                u=(u-d*d.dot(u)).normalized();v=u.cross(d)
                frame.append((p,u,v))
            frames.append(frame)
        def path(t,s,pose):
            p,u,v=frames[pose][round(t*(len(points[0])-1))]
            rr=r(t) if callable(r) else r
            return p+rr*(u*cos(tau*s)+v*sin(tau*s)),color
        length=sum((pt-pp).length for pt,pp in zip(points[0][1:],points[0]))
        self.grid(n,len(points[0])-1,path,.073,length*.013)
    def seam(self,fn,count,color=thread,r=.33):
        for j in range(count):
            a=(j+.12)/count;b=(j+.82)/count
            path=[[fn(mix(a,b,t),pose) for t in (0,.5,1)] for pose in range(1+self.morph)]
            self.tube(path,lambda t:r*(.68+.32*sin(pi*t)),color,4)
palm=Part('01 | Gloves · padded back & thenar',0)
digits=Part('02 | Fingers · grasp / release / press',0,2)
binding=Part('03 | Piping & cut edges',0)
embroidery=Part('04 | Waxed seams',2)
mobile=Part('05 | Finger panels & thread',2,2)
cloth=Part('06 | Ribbed wristlet',1)
metal=Part('07 | Press stud',3)
sleeve=Part('08 | Down shell · forearm',1,sleeve=True)
seams=Part('09 | Sleeve welts',2,sleeve=True)
# Palm axis rotates from the wrist toward the back of the steering rim.
rows=[
 (10,-91,99,27,33,.76),(12,-82,90,29,35,.758),(13,-75,80,29,35,.76),
 (15,-66,71,27.8,34,.75),(17,-57,62,27,34,.71),(19,-47,54,25,37,.67),
 (22,-38,47,24,40,.58),(24,-29,40,23,44,.51),(27,-20.5,33.5,22,47,.40),
 (29,-12,27.4,20.6,48,.288),(30,-6,20,19.2,48,.178),(31,-2,13,17,47,.09),
 (31,0,6,13,45,.06),(29,0,0,8.8,41,.055),(29,0,-2,.4,31,.033)]
# Wrinkles follow lines of compression around the interphalangeal joints.
def crease(q,w):
    d=q/w
    if abs(d)>4:return 0
    return .68*bell(d+.84,.89)-.85*bell(d,.54)+.43*bell(d-1.1)
def guard(p):
    x,y,z=p
    if abs(z)<17.2:
        cx=sqrt(max(0,172**2-y*y))-172
        x=max(x,cx+sqrt(max(0,17.2**2-z*z)))
    return Vector((x,y,z))
def hand(t,a,extra=0):
    x,y,z,w,h,r=spline(rows,t)
    ca,sa=cos(a),sin(a)
    back=clamp(ca*2.3)
    ridge=0
    # Three raised darts sewn into the leather over the second to fourth tendons.
    for j in (-1,0,1):
        line=.41*j*(.85+.17*t)+.045*cos(t*5)
        d=(a+pi)%tau-pi-line
        ridge+=bell(d,.062)*smooth((t-.285)*16)*smooth((.785-t)*12)*.95
    # Slightly asymmetric metacarpal heads.
    for j in range(4):
        ridge+=1.78*back*bell(t-.815+j*.018,.095)*bell(h*sa-(32-j*21),9.8)
    # Drawn leather on the underside of the index, gathered at the wrist.
    ridge+=1.28*crease(t-.61-.065*ca-.016*sin(a*3),.009)*(.35+.65*max(0,sa))
    ridge+=.82*crease(t-.664-.082*ca-.023*sin(a*2),.011)*(.5+.5*max(0,sa))
    ridge+=1.3*crease(t-.437+.109*sa+.011*cos(5*a),.012)*(.6+.4*ca)
    ridge+=1.6*crease(t-.38+.061*sa+.018*cos(4*a),.012)
    ridge+=1.21*crease(t-.32+.047*sa+.013*sin(a*5),.009)
    ridge+=1.02*crease(t-.279+.021*sa,.009)
    ridge+=.63*crease(t-.778+.042*ca,.009)
    ridge+=.48*crease(t-.804+.046*ca,.008)
    ridge+=.21*sin(46*t+1.9*sin(4*a))*sin(a*8+t*12)
    # Ridge binding runs along the index-finger edge.
    ridge-=.68*bell(a-1.38,.044)*smooth(7*(.91-t))
    u=(w+extra+ridge)*sgnpow(ca,.94);v=(h+extra+ridge)*sgnpow(sa,.91)
    p=guard(Vector((x+u,y+v*cos(r),z+v*sin(r))))
    k=(.75+.2*ca+.08*sa)+.23*min(1,max(-1,ridge))
    k*=.75+.25*smooth((t-.225)*9)
    k*=1.-.32*bell(a-1.4,.067)
    k*=.7+.3*smooth((1-t)*9)
    k*=1-.34*bell(t-.643,.21)*bell(a-2.51,.57)
    return p,tint(glove,max(.22,k))
palm.grid(62,94,lambda t,s,_:hand(t,s*tau),2.93,1.8)
def palmPath(fn,n=61):
    return [hand(*fn(i/n))[0] for i in range(n+1)]
def palmSeam(fn,count,color=thread,r=.31):
    embroidery.seam(lambda t,p:hand(*fn(t))[0],count,color,r)
for a in [1.37,4.76]:
    binding.tube(palmPath(lambda t:(.15+t*.732,a,.04)),.91,piping)
    palmSeam(lambda t:(.17+.69*t,a+.065,.19),25,thread,.365)
    palmSeam(lambda t:(.17+.69*t,a-.055,.13),25,softThread,.32)
for j in (-1,0,1):
    p=lambda t:.338+t*.425
    a=lambda t:.41*j*(.85+.17*p(t))+.045*cos(p(t)*5)
    binding.tube(palmPath(lambda t:(p(t),a(t),.01)),lambda t:.12+.72*sin(t*pi)**.52,reinforcement)
    palmSeam(lambda t:(p(t),a(t)+.043,.22),16,softThread,.26)
# Stitched oval reinforcement patch follows the palm and frames the thumb web.
def saddle(t,s,pose=0):
    a=1.445+s*(1.09+.09*sin(t*pi))
    f=.258+.056*s+.058*sin(4*s)
    h=.77+.085*cos(3.8*s)
    p,col=hand(mix(f,h,t),a,.83)
    return p,tint(reinforcement,.88+.1*cos(t*12))
palm.grid(20,46,saddle, .55,1.02,False)
for s in [.065,.94]:
    embroidery.seam(lambda t,p:saddle(t,s)[0],24,softThread,.36)
# Perforated leather strap with edge piping over a knitted undercuff.
def belt(t,a):
    f=.168+.106*t+.013*sin(a*3)
    return hand(f,a,1.51+.53*sin(t*pi))
palm.grid(61,8,lambda t,s,p:(belt(t,s*tau)[0],reinforcement),2.4,.19)
for v in (.05,.92):
    binding.tube([belt(v,i*tau/72)[0] for i in range(73)],.53,piping)
    embroidery.seam(lambda t,p:belt(v*.76+.12,t*tau)[0],59,softThread,.32)
def snap(t,s,_):
    a=tau*s
    n=Vector((.21,.67,.71)).normalized();u=n.orthogonal().normalized();v=u.cross(n)
    p=belt(.5,1.34)[0]
    r,z=spline([(6,0),(6.3,1),(5.7,2.1),(5.1,2.4),(4.5,2.05),(3,2.47),(.1,2.6)],t)
    return p+n*z+r*(u*cos(a)+v*sin(a)),dye((121,111,97) if t<.5 else (63,62,64))
metal.grid(24,10,snap,.11,.11)
# Finger and thumb sections follow the wheel in the rest pose. The primary shape keys
# unfold each joint progressively for release and pointing at the radio.
def phalanx(i,pose):
    shape=[
      (32,-3,23,10.7),(30.2,-.4,12,12.1),(29.2,.55,1,12.3),
      (27.7,.7,-9,11.41),(21,1.5,-19.5,11.3),(12.3,1,-26.8,10.9),
      (1.4,1,-29,10.4),(-9.4,1,-27.4,10.1),(-18.3,.5,-22.6,10),
      (-24.2,.35,-14.2,9.5),(-26.38,0,-6.1,9.4),(-26.1,-.32,.7,9.2),
      (-25.8,-.7,4.4,7.1),(-25.7,-1.1,6.8,4.5),(-25.6,-1.1,7.3,.25)]
    free=[
      (32,-3,23,10.7),(30.7,-.4,12,12.1),(31,.55,1,12.3),
      (31.7,.7,-10,11.41),(31.4,1.5,-21,11.3),(30,2,-32.5,10.9),
      (27.6,2.4,-42.9,10.4),(24.1,2.8,-52.5,10.1),(19.9,3.2,-60.5,10),
      (14.2,3.5,-68.9,9.5),(8,3.7,-74.1,9.4),(2.1,4,-78.7,9.2),
      (-1.2,4.1,-80.4,7.1),(-3.5,4.2,-82.7,4.5),(-4,4.3,-83.3,.25)]
    out=[]
    for j,(x,y,z,r) in enumerate(shape):
        u,v,w,_=free[j];t=j/(len(shape)-1)
        # Relaxation keeps the fingertips bent while clearing the rim.
        m=0 if pose==0 else (.84-i*.062 if pose==1 else 1 if i==0 else .109)
        factor=(1,1,.993,.94)[i]
        if i==0 and pose==2:u+=21*t*t;v*=.4
        if i==0:y-=3.1*(1-smooth(t*5))
        if i==3 and j<3:y+=5.3*(1-smooth(t*6))
        if i==3 and j>=6:
            x+=4*(t-.45);z-=17*(t-.45)
        if i==1 and j>=9:z+=3*(t-.5)
        x=mix(x,u,m);y=mix(y,v,m)+[32.8,11.2,-10.62,-30.46][i]+(1.5-i)*t*(1.9*m if pose==1 else -1.9)
        z=mix(z,w,m)
        if pose:x+=4.7*t*max(0,1-abs(t-.61)*1.5)*m
        x-=max(0,172-sqrt(max(0,172**2-y*y)))
        out.append((x,y,z,r*factor))
    return out
def thumb(pose):
    shape=[
        (16,-36,56,3),(12,-31,53,13.2),(7,-23,49,17.2),
        (1,-15,43.3,18.4),(-5,-5.6,37.7,17.7),(-10.6,1.5,33.7,16.3),
        (-15.1,9.7,31.3,15.6),(-19.7,15.4,28.2,15.6),(-22.8,20.4,25.3,15.13),
        (-24.3,25.1,23.8,14.66),(-25.68,29.8,22.4,14.32),(-26.3,33.5,20.9,13.79),
        (-26.6,36.36,18.7,13),(-26.7,39.45,16.6,8.2),(-26.8,41.23,15.41,3.5),(-26.8,41.9,15.1,.36)]
    result=[]
    for j,(x,y,z,r) in enumerate(shape):
        t=j/(len(shape)-1)
        rest=smooth((t-.13)/.87)
        if pose==1:x-=12*rest;y+=6*rest;z+=17*rest
        if pose==2:x-=17*rest;y-=8*rest;z-=25*rest
        result.append((x,y,z,r))
    return result
def makeDigit(index):
    big=index==4
    curves=[thumb(p) if big else phalanx(index,p) for p in range(3)]
    guide=Vector((-.32,.1,.96)) if big else Vector((0,1,0))
    def section(t,a,pose,extra=0):
        path=curves[pose]
        x,y,z,r=spline(path,t)
        direction=(Vector(spline(path,t+.0001)[:3])-Vector(spline(path,t-.0001)[:3])).normalized()
        u=(guide-direction*guide.dot(direction)).normalized()
        v=u.cross(direction).normalized()
        # Sharp paired wrinkles where leather bunches when the joint bends.
        m=0.
        for j,q in enumerate((.366,.413,.612,.652) if big else (.282,.32,.63,.68)):
            m+=(.76 if j%2==0 else 1.02)*crease(t-q+.024*sin(a+j*.52)+.013*sin(3*a),.0115)
        m+=.27*sin(6*a+3*t)*sin(83*t+1.5*cos(a*3))
        m*=1.-.37*(pose==1)
        m*=1.-smooth((t-.77)*6)
        k=sin(a) if big else cos(a)
        m+=.49*bell(t-.57,.064)*k
        if not big:m-=.56*bell(sin(a),.161)
        else:m-=.58*bell(cos(a),.14)
        rr=r+m*smooth((1-t)*14)+extra
        p=Vector((x,y,z))+rr*(u*cos(a)*(1 if big else 1.012)+v*sin(a)*(1.01 if big else .94))
        shade=.91+.14*m+.04*cos(5*a+t*4)
        if not big:
            shade*=.69+.32*abs(sin(a))
            shade*=.55+.45*smooth((t-.084)*12)
        else:
            shade*=.57+.46*smooth((t-.158)*6)
            shade*=1-.23*bell(a-1.34,.169)
        if t>.778:
            s=smooth((t-.778)/.222)
            anchor=Vector(spline(path,.778)[:3])
            axis=(anchor-Vector(spline(path,.704)[:3])).normalized()
            a2=(guide-axis*guide.dot(axis)).normalized()
            b2=a2.cross(axis)
            top=spline(path,.778)[3]
            rad=top*cos(s*pi/2)+extra
            p=anchor+axis*(top*.93*sin(s*pi/2))+rad*(a2*cos(a)+b2*sin(a))
        if big and pose==0:
            cx=sqrt(max(0,172**2-p.y**2))-172
            p.z=max(p.z,sqrt(max(0,17.46**2-(p.x-cx)**2)))
        return p,tint(glove,max(.22,shade))
    if big:
        global thumbSurf
        thumbSurf=section
    digits.grid(32 if big else 21,74 if big else 46,lambda t,s,p:section(t,s*tau,p),1.18 if big else .85,1.38)
    if big:
        # Bound saddle seam wraps the inside of the thumb to its pad.
        for side,a in enumerate([1.32,4.69]):
            path=lambda t,pose,offset=0:section(.2+t*.737,a+.34*sin(t*3.6)+offset-(.51 if big else 0),pose,.24)[0]
            pts=[[path(i/48,p) for i in range(49)] for p in range(3)]
            mobile.tube(pts,.78,piping,6)
            mobile.seam(lambda t,p:path(t,p,.211),22,thread,.392)
            if side==0:mobile.seam(lambda t,p:path(t,p,-.169),21,softThread,.317)
    else:
        mobile.seam(lambda t,p:section(.123+t*.807,.25,p,.18)[0],16,softThread,.289)
for i in range(5):makeDigit(i)

# A crescent of leather spans the first web space, wrapping onto the top
# of the thumb and adjoining the index finger without a visible open seam.
def web(t,s,pose,raiseBy=0):
    f=min(1,t/.88)
    r=hand(.208+.593*f,1.75+.16*sin(pi*f),-.81)[0]
    l=thumbSurf(.115+.384*f,-.194-.36*f,pose,-1.13)[0]
    p0=hand(.224+.52*f,2.88-.1*f,.79)[0]
    l=p0.lerp(l,smooth((f-.065)*3.88))
    p=r.lerp(l,s)
    e=sin(pi*s)
    h=e*(3.2+1.24*sin(4*t+1.1*s))
    h+=e*(1.53*crease(t-.292-.17*s,.027)+1.68*crease(t-.42-.16*s,.023)+1.24*crease(t-.636+.166*s,.031)+1.13*crease(t-.79+.18*s,.019))
    h+=raiseBy-.6
    p.z+=.82*h
    p.y+=.54*h
    # Seat the heel of the web over the wheel, with a tucked return.
    pull=smooth((t-.645)/.355)
    p.z-=pull*(13+8*e)
    p.y-=pull*(6+7*e)
    p.y-=4.8*e*(f**2)
    p.z-=1.22*sin(t*6.7-.2)*e+.21*(1-e)
    if pose==0 and p.z<17.6:p.z=max(p.z,sqrt(max(0,17.55**2-p.x**2)))
    return p,tint(glove,clamp(.84+.035*h-.38*pull,.38,1))
digits.grid(23,37,web,.69,1.21,False)
for s in [.096,.85]:
    path=lambda t,p,offset=0:web(.087+.624*t,s+offset+(.058 if s>.5 else -.06)*sin(t*5.1),p,.89)[0]
    mobile.tube([[path(j/38,p) for j in range(39)] for p in range(3)],.58,piping,5)
    mobile.seam(lambda t,p:path(t,p,-.051 if s>.5 else .051),20,softThread,.39)
# A gusset joins the index MCP knuckle to the palm.
def gusset(t,s,p):
    x,y,z,r,h=spline([(26,25,25,4,6),(28,30,19,10,10),(29,32.6,13,13,12.6),(28.7,33.1,7,12.3,12),(28,33.6,1,11.6,11.3),(27,33.6,-4,8,9.5)],t)
    a=s*tau
    return guard((x+r*cos(a),y+h*sin(a),z+.45*sin(a))),tint(glove,.82+.18*sin(a))
palm.grid(23,17,gusset,.84,.43)
# Stitched ribbed undercuff and a gathered quilted nylon sleeve.
def wrist(t,s,_):
    a=s*tau
    k,r,h=spline([(0,22,30),(.4,31,39),(2.4,33,41),(5,34,42),(9,33.6,42),(15,34,42),(21,34,40),(25,32,38),(26,27,33)],t)
    creasing=cos(a*52)*.78+.22*cos(104*a)+.35*sin(12*a+2*t)
    r+=creasing;h+=creasing
    return Vector((13-k*.12+r*cos(a),-68-k*.7-h*.714*sin(a),73+k*.714-h*.70*sin(a))),tint(cuff,.83+.21*creasing)
cloth.grid(155,16,wrist,3.6,.42)
def coat(t,a,extra=0):
    x,y,z,r,h=spline([(0,0,0,24,28),(0,0,3,37,39),(0,0,7,41,43),(-1,0,11,44,44),
      (-1,1,19,44.7,45),(-2,2,26,42,44),(-4,3,35,45,48),(-4,4,47,51,53),(-5,6,63,53,56),
      (-6,6,78,52,53),(-6,6,96,51,52),(-6,7,114,54,56),(-6,6,134,54,55),(-5,6,170,57,57),
      (-3,6,230,61,61),(-3,4,293,65,64),(-2,1,365,71,70),(0,0,420,75,74)],t)
    ax=(a+pi)%tau-pi
    hyp=.32+.68*smooth(t*8)
    ridge=0
    for q,k,sigma,phase in [(.18,1.1,.009,.55),(.275,2.7,.017,-1.5),(.38,3.3,.019,2.6),(.48,3.61,.019,1.72),(.606,3.62,.023,2.41),(.726,3.9,.016,-.65)]:
        ridge+=k*crease(t-q-.043*cos(a+phase)-.019*sin(3*a+phase),sigma)*(.6+.33*cos(2*a+phase))
    ridge+=1.35*sin(11*a+3.8*sin(t*13))*bell(t-.31,.23)
    ridge+=.75*sin(23*a+1.53*cos(t*22))*(1-smooth((t-.31)*5))
    ridge+=.6*sin(5*a+13*t)+.37*cos(9*a-24*t)
    ridge-=1.48*bell(ax+.92-.29*t,.053)
    u=(r+extra+ridge)*cos(a);v=(h+extra+ridge)*sin(a)
    rgb=jacket if t>.197 else cuff
    return Vector((x+u,y-v,z+.85*sin(3*a+5*t))),tint(rgb,clamp(.83+.114*ridge,.33,1.27)*hyp)
sleeve.grid(57,84,lambda t,s,p:coat(t,tau*s),4.52,5.2)
for side in [-.92,2.4]:
    seams.tube([coat(j/68,side+.29*j/68,.73)[0] for j in range(69)],.98,lining)
    seams.seam(lambda t,p:coat(.042+t*.78,side+.29*(.042+t*.78)+.085,.17)[0],58,dye((70,71,76)),.33)
for u in [.17,.201]:
    seams.tube([coat(u,tau*j/68,.3)[0] for j in range(69)],.66,lining)
# Convert the model into Blender's Z-up coordinates and pack the same meshes
# for the browser. The authored mesh, normals and shape keys remain in the .blend.
def bcoords(p):return np.column_stack((p[:,0],-p[:,2],p[:,1]))*.001
def calc(p,ix,seam):
    n=np.zeros_like(p)
    f=p[ix]
    cr=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0])
    for j in range(3):np.add.at(n,ix[:,j],cr)
    for l,r in seam:
        n[l]=n[r]=n[l]+n[r]
    return n/np.maximum(1.e-12,np.linalg.norm(n,axis=1,keepdims=True))
def qnormal(n):return np.rint(np.clip(n,-1,1)*127).astype('i1')
def entry(slot):
    pos=[np.array(v,dtype='f') for v in slot.pts]
    if not slot.sleeve:
        # Slight extension of the wrist with a thicker distal radius.
        for xyz in pos:
            k=np.clip((xyz[:,2]-18)/68,0,1)
            k=k*k*(3-2*k)
            xyz[:,0]+=k*((xyz[:,0]-12)*.135-11.1)
            xyz[:,1]+=k*(xyz[:,1]+75)*.041
            # The dorsal pads sit proud of the fingers and soften the MCP corner.
            d=np.clip((xyz[:,0]-24)/15,0,1)
            xyz[:,0]+=d*3.3*np.exp(-((xyz[:,2]-23)/32)**2)
            top=np.clip((xyz[:,1]-29)/19,0,1)
            xyz[:,1]-=d*top*top*4.63
            xyz[:,2]+=d*1.8*top*np.exp(-((xyz[:,2]-6)/23)**2)
        # Compress flexible leather against the rim in both contact poses.
        # Keep the wrist and finger webs outside the steering wheel surface.
        for xyz in pos[:2]:
            x,y,z=xyz.T
            dist=np.hypot(x+172,y)
            radial=np.hypot(dist-172,z)
            threshold=17.53+np.clip(-z/12,0,1)*.45
            growth=np.clip(threshold/np.maximum(.1,radial),1,9)
            x+=((x+172)/dist)*(dist-172)*(growth-1)
            y+=(y/dist)*(dist-172)*(growth-1)
            z*=growth
    if slot.morph:
        # The fingertip path is an arc, not a straight line through the wheel.
        # Offset the distal phalanges while the second joint starts extending.
        extra=pos[0].copy()
        k=np.clip((-pos[1][:,2]-23)/26,0,1)
        k=k*k*(3.-2.*k)
        extra[:,0]-=10.25*k;extra[:,2]-=3.4*k
        pos.append(extra)
    f=np.asarray(slot.faces,dtype='<u2')
    no=[calc(v,f,slot.joins) for v in pos]
    uv=np.asarray(slot.uv,dtype='f')
    colors=np.asarray(slot.colors,dtype='f')
    raw=[]
    for j,v in enumerate(pos):
        raw.extend((np.rint(v*64).astype('<i2').reshape(-1).view('u1'),qnormal(no[j]).reshape(-1).view('u1')))
    raw.extend((np.rint(uv*4000).astype('<i2').reshape(-1).view('u1'),np.rint(np.clip(colors,0,1)*1023).astype('<u2').reshape(-1).view('u1'),f.reshape(-1).view('u1')))
    block=pack(np.concatenate(raw))
    me=bpy.data.meshes.new(slot.name);verts=bcoords(pos[0])
    me.from_pydata(verts.tolist(),[],slot.faces);me.update()
    me.materials.append(mats[slot.mat]);me.polygons.foreach_set('use_smooth',np.ones(len(f),dtype=np.bool_))
    layer=me.uv_layers.new(name='Grain direction')
    layer.uv.foreach_set('vector',uv[f].reshape(-1))
    col=me.color_attributes.new(name='Dye',type='FLOAT_COLOR',domain='POINT')
    rgba=np.ones((len(colors),4),dtype='f');rgba[:,:3]=colors
    col.data.foreach_set('color',rgba.reshape(-1))
    me.normals_split_custom_set_from_vertices(bcoords(no[0])*1000)
    obj=bpy.data.objects.new(slot.name,me);right.objects.link(obj)
    if slot.morph:
        obj.shape_key_add(name='Gripping rim')
        for i,name in enumerate(('Regrip','Select track','Knuckle roll')):
            sk=obj.shape_key_add(name=name,from_mix=False)
            sk.data.foreach_set('co',bcoords(pos[i+1]).astype('f').reshape(-1))
    obj.parent=armRoot if slot.sleeve else handRoot
    return dict(name=slot.name,mat=slot.mat,pose=len(pos)-1,arm=slot.sleeve,n=len(pos[0]),data=block)
right=bpy.data.collections.new('Right | Driver');sc.collection.children.link(right)
def empty(name,parent=None):
    ob=bpy.data.objects.new(name,None);right.objects.link(ob)
    ob.empty_display_type='PLAIN_AXES';ob.empty_display_size=.032;ob.parent=parent
    return ob
handRoot=empty('Wrist · wheel grip');handRoot.location=(.172*cos(.438),0,.172*sin(.438));handRoot.rotation_euler.y=-.438
armRoot=empty('Elbow · aim',handRoot);armRoot.location=(.001,-.082,-.075);armRoot.rotation_euler.x=.72
assets=[entry(p) for p in parts]
left=bpy.data.objects.new('Left | Mirrored grip',None)
left.instance_type='COLLECTION';left.instance_collection=right;sc.collection.objects.link(left)
left.scale.x=-1;left.empty_display_size=.025
bpy.ops.mesh.primitive_torus_add(major_radius=.172,minor_radius=.0173,major_segments=160,minor_segments=32,rotation=(pi/2,0,0))
rim=bpy.context.object;rim.name='Reference · 344 mm wheel core'
rim.data.materials.append(mats[0])
wheelDye=rim.data.color_attributes.new(name='Dye',type='FLOAT_COLOR',domain='POINT')
for point in wheelDye.data:point.color=(.024,.021,.02,1.)
for uv in rim.data.uv_layers.active.uv:uv.vector=(uv.vector[0]*13.7,uv.vector[1]*1.23)
for face in rim.data.polygons:face.use_smooth=True
world=bpy.data.worlds.new('Studio');world.use_nodes=True;sc.world=world
world.node_tree.nodes['Background'].inputs[0].default_value=(.024,.029,.038,1.)
def aim(o,p):
    o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.01,-.541,.164))
cam=bpy.context.object;cam.data.lens=32;cam.data.clip_start=.005;aim(cam,(0,0,-.002));sc.camera=cam
for p,col,power,size in [((-.22,-.24,.39),(1,.72,.41),3.25,.3),((.29,-.39,.07),(.56,.68,1),1.6,.46),((.3,.22,.39),(1,.77,.49),2.8,.29)]:
    bpy.ops.object.light_add(type='AREA',location=p);l=bpy.context.object
    l.data.energy=power;l.data.color=col;l.data.shape='DISK';l.data.size=size;aim(l,(.01,0,.043))
bpy.ops.object.select_all(action='DESELECT')
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            s=area.spaces.active
            s.clip_start=.001;s.clip_end=10;s.overlay.show_overlays=False
            s.region_3d.view_distance=.61;s.region_3d.view_location=(0,0,.026)
            s.region_3d.view_rotation=cam.rotation_euler.to_quaternion()
            s.shading.color_type='VERTEX'
sc['Controls']='Use shape keys on 02 and 05 in tandem. Regrip opens the hand, Select track points at the radio, Knuckle roll guides the tips around the rim.'
sc['Reference']='The unadorned wheel core is a dimension reference for fitting the gloves. The complete car is separate.'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(P/'gloves.blend'),compress=True)
(P/'hands-data.js').write_text('export default '+json.dumps(dict(maps=maps,meshes=assets),separators=(',',':')))
print('Gloves:',sum(len(p.faces) for p in parts),'triangles each;',len(json.dumps(assets)),'bytes of packed geometry')
