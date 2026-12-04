import bpy, bmesh, math, random, sys, os
HERE=os.path.dirname(os.path.abspath(__file__))
from mathutils import Vector, Matrix, noise
R=random.Random(7)
FONT=os.path.join(HERE,'serif500.ttf')

def srgb(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4) for x in c)+(1,)

def reset(w,h,samples=64,transparent=False,seed=7):
    global R
    R=random.Random(seed)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.samples=samples; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=0.025
    s.cycles.use_denoising=True
    s.cycles.max_bounces=10; s.cycles.transmission_bounces=10; s.cycles.glossy_bounces=5; s.cycles.transparent_max_bounces=8
    s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.cycles.sample_clamp_indirect=6
    s.render.resolution_x=w; s.render.resolution_y=h
    s.render.film_transparent=transparent
    s.render.image_settings.file_format='PNG'
    s.render.image_settings.color_mode='RGBA' if transparent else 'RGB'
    s.view_settings.view_transform='AgX'
    s.view_settings.look='AgX - Medium High Contrast'
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True
    bg=wd.node_tree.nodes['Background']; bg.inputs[0].default_value=srgb('#0b0708'); bg.inputs[1].default_value=1.0
    return s

def mat(name,color,rough=0.5,metal=0.0,trans=0.0,ior=1.45,emit=None,estr=0,sss=0,coat=0,spec=0.5,bump=0,bscale=20,var=None,vscale=4):
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; p=nt.nodes['Principled BSDF']
    c=srgb(color) if isinstance(color,str) else color
    p.inputs['Base Color'].default_value=c
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    p.inputs['IOR'].default_value=ior
    p.inputs['Transmission Weight'].default_value=trans
    p.inputs['Coat Weight'].default_value=coat
    p.inputs['Specular IOR Level'].default_value=spec
    if sss:
        p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Scale'].default_value=0.05
    if emit:
        p.inputs['Emission Color'].default_value=srgb(emit); p.inputs['Emission Strength'].default_value=estr
    tc=nt.nodes.new('ShaderNodeTexCoord')
    if var:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=vscale; n.inputs['Detail'].default_value=6
        r=nt.nodes.new('ShaderNodeValToRGB')
        r.color_ramp.elements[0].position=0.35; r.color_ramp.elements[1].position=0.68
        r.color_ramp.elements[0].color=c; r.color_ramp.elements[1].color=srgb(var)
        nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        nt.links.new(n.outputs['Fac'],r.inputs['Fac']); nt.links.new(r.outputs['Color'],p.inputs['Base Color'])
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=4
        b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=0.05
        nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        nt.links.new(n.outputs['Fac'],b.inputs['Height']); nt.links.new(b.outputs['Normal'],p.inputs['Normal'])
    return m

def link(o):
    bpy.context.collection.objects.link(o); return o

def meshobj(name,verts,faces,m=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    if smooth:
        for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,me); link(o)
    if m: me.materials.append(m)
    return o

def place(o,loc=(0,0,0),rot=(0,0,0),scale=1):
    o.location=loc; o.rotation_euler=rot
    o.scale=(scale,)*3 if isinstance(scale,(int,float)) else scale
    return o

def superloop(w,d,n,seg):
    pts=[]
    for i in range(seg):
        t=2*math.pi*i/seg; c,s=math.cos(t),math.sin(t)
        pts.append((w*math.copysign(abs(c)**(2/n),c), d*math.copysign(abs(s)**(2/n),s)))
    return pts

def loft(profile,m,n=2,seg=96,name='loft',cap=True,smooth=True):
    # profile: list of (z, half_width, half_depth)
    V=[];F=[]
    for z,w,d in profile:
        V+= [(x,y,z) for x,y in superloop(w,d,n,seg)]
    for k in range(len(profile)-1):
        for i in range(seg):
            a=k*seg+i;b=k*seg+(i+1)%seg
            F.append((a,b,b+seg,a+seg))
    if cap:
        F.append(tuple(range(seg-1,-1,-1)))
        F.append(tuple(range((len(profile)-1)*seg,len(profile)*seg)))
    o=meshobj(name,V,F,m,smooth)
    if smooth:
        o.data.set_sharp_from_angle(angle=math.radians(40))
    return o

def rounded(z0,z1,w,d,r=0.08,steps=7):
    P=[]
    for i in range(steps+1):
        a=i/steps*math.pi/2
        P.append((z0+r-r*math.cos(a), w-r+r*math.sin(a), d-r+r*math.sin(a)))
    for i in range(steps+1):
        a=i/steps*math.pi/2
        P.append((z1-r+r*math.sin(a), w-r+r*math.cos(a), d-r+r*math.cos(a)))
    return P

def text(body,size,loc,m,spacing=1.25,rot=(math.pi/2,0,0),extrude=0.004):
    cu=bpy.data.curves.new('t','FONT'); cu.body=body; cu.size=size
    cu.font=bpy.data.fonts.load(FONT,check_existing=True)
    cu.align_x='CENTER'; cu.align_y='CENTER'; cu.space_character=spacing; cu.extrude=extrude
    o=bpy.data.objects.new('t',cu); link(o); cu.materials.append(m)
    return place(o,loc,rot)

def empty(): 
    e=bpy.data.objects.new('grp',None); link(e); return e

STYLES={
 'oud':dict(liq='#7a2c08',glass='#f0d8c4',n=9,w=0.70,d=0.42,h=1.70,cap='column',label='OUD'),
 'iris':dict(liq='#6a4aa8',glass='#f1eaff',n=2,w=0.66,d=0.50,h=1.86,cap='orb',label='IRIS'),
 'pluie':dict(liq='#4f9aa0',glass='#eefaff',n=4,w=0.72,d=0.40,h=1.82,cap='block',label='PLUIE'),
 'rain':dict(liq='#5f9ea6',glass='#eefaff',n=4.5,w=0.74,d=0.40,h=1.78,cap='block',label=''),
 # name: liquid colour, glass tint, superellipse n, half width, half depth, height, cap kind
 'signature':dict(liq='#c4561f',glass='#fff4ec',n=4.5,w=0.74,d=0.40,h=1.78,cap='block',label=''),
 'noir':dict(liq='#3a2a24',glass='#8d817c',n=7,w=0.66,d=0.40,h=1.86,cap='black',label='NOIR'),
 'rouge':dict(liq='#a30f30',glass='#ffe4e6',n=2,w=0.80,d=0.52,h=1.62,cap='orb',label='ROUGE'),
 'amber':dict(liq='#d98a1c',glass='#fff6e2',n=3,w=0.70,d=0.46,h=1.84,cap='column',label='AMBER'),
}
def bottle(kind,loc=(0,0,0),rz=0,scale=1,tilt=0):
    S=STYLES[kind]; g=empty()
    gold=mat('gold','#d9b676',rough=0.22,metal=1)
    glass=mat('glass',S['glass'],rough=0.015,trans=1,ior=1.47)
    liq=mat('liq',S['liq'],rough=0.0,trans=1,ior=1.36,emit=S['liq'],estr=0.10 if kind!='noir' else 0.012)
    w,d,h,n=S['w'],S['d'],S['h'],S['n']; parts=[]
    nt=liq.node_tree; pb=nt.nodes['Principled BSDF']
    tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); mr=nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'
    mr.inputs['From Min'].default_value=0.15; mr.inputs['From Max'].default_value=h*0.95
    k={'noir':0.04,'oud':0.2,'iris':0.28}.get(kind,0.35)
    mr.inputs['To Min'].default_value=k; mr.inputs['To Max'].default_value=0.012
    nt.links.new(tc.outputs['Object'],sx.inputs[0]); nt.links.new(sx.outputs['Z'],mr.inputs['Value']); nt.links.new(mr.outputs[0],pb.inputs['Emission Strength'])
    if kind=='rouge':
        prof=[(0,w*0.62,d*0.62),(0.04,w*0.72,d*0.72),(0.2,w*0.9,d*0.9),(0.45,w*0.99,d*0.99),(0.7,w,d),(1.0,w*0.95,d*0.95),(1.25,w*0.82,d*0.82),(1.45,w*0.6,d*0.6),(1.57,w*0.38,d*0.4),(h,0.2,0.2)]
        inner=[(z,a-0.055,b-0.055) for z,a,b in prof if 0.19<z<1.4]
        inner=[(0.14,w*0.74,d*0.72)]+inner+[(1.40,w*0.6,d*0.58)]
    else:
        prof=rounded(0,h,w,d,0.11 if kind!='noir' else 0.05)
        inner=rounded(0.19,h-0.2,w-0.075,d-0.075,0.07)
    parts.append(loft(prof,glass,n=n,name='shell'))
    parts.append(loft(inner,liq,n=n,name='liquid'))
    z=h
    parts.append(loft(rounded(z-0.01,z+0.09,0.25,0.25,0.015),gold,name='collar'))
    parts.append(loft(rounded(z+0.09,z+0.17,0.19,0.19,0.01),gold,name='neck'))
    # dip tube
    parts.append(loft([(0.24,0.006,0.006),(z,0.006,0.006)],mat('tube','#e8e0d8',rough=0.1,trans=1,ior=1.2),seg=12))
    parts[-1].location=(0.04,d*0.35,0)
    z+=0.17
    if S['cap']=='block':
        parts.append(loft(rounded(z,z+0.52,0.37,0.27,0.045),gold,n=6))
        parts.append(loft(rounded(z+0.47,z+0.485,0.374,0.274,0.004),mat('g2','#8a6c3c',rough=.35,metal=1),n=6))
    elif S['cap']=='black':
        parts.append(loft(rounded(z,z+0.5,0.34,0.30,0.03),mat('lac','#0c0a0a',rough=0.12,coat=1),n=10))
        parts.append(loft(rounded(z,z+0.045,0.348,0.308,0.008),gold,n=10))
    elif S['cap']=='orb':
        prof=[(z+0.31-0.31*math.cos(a),max(0.02,0.36*math.sin(a)),max(0.02,0.36*math.sin(a))) for a in [math.pi*(0.12+0.88*i/24) for i in range(25)]]
        zmin=prof[0][0]; prof=[(p[0]-zmin+z,p[1],p[2]) for p in prof]
        parts.append(loft(prof,gold))
    else:
        for i in range(40):
            pass
        V=[];seg=160;F=[]
        for k,(zz,rr) in enumerate([(z,0.27),(z+0.015,0.30),(z+0.55,0.30),(z+0.575,0.27)]):
            for i in range(seg):
                a=2*math.pi*i/seg; r=rr*(1+0.025*math.cos(a*40))
                V.append((r*math.cos(a),r*math.sin(a),zz))
        for k in range(3):
            for i in range(seg):
                a=k*seg+i;b=k*seg+(i+1)%seg;F.append((a,b,b+seg,a+seg))
        F.append(tuple(range(3*seg,4*seg)));F.append(tuple(range(seg-1,-1,-1)))
        parts.append(meshobj('flute',V,F,gold,False))
    ink=mat('ink','#e6c689',rough=0.3,metal=1,emit='#e8cd95',estr=0.55)
    fy=-d-0.006
    zl=0.95 if kind!='rouge' else 0.78
    if S['label']:
        parts.append(text('ÉLIXIR',0.17,(0,fy,zl+0.09),ink,1.3))
        parts.append(text(S['label'],0.075,(0,fy,zl-0.11),ink,1.9))
    else:
        parts.append(text('ÉLIXIR',0.23,(0,fy,zl+0.07),ink,1.3))
        parts.append(text('EXTRAIT DE PARFUM',0.052,(0,fy,zl-0.17),ink,1.6))
    parts.append(loft([(zl-0.03,0.13,0.002),(zl-0.025,0.13,0.002)],ink,n=10,seg=24))
    parts[-1].location.y=fy
    for p in parts: p.parent=g
    return place(g,loc,(0,tilt,rz),scale)

def look(o,target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

def camera(loc,target,lens=70,fstop=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens
    o=bpy.data.objects.new('c',c); link(o); o.location=loc; look(o,target)
    bpy.context.scene.camera=o
    if fstop:
        c.dof.use_dof=True; c.dof.aperture_fstop=fstop
        c.dof.focus_distance=(Vector(focus or target)-Vector(loc)).length
    return o

def area(loc,target,power,color='#ffffff',size=1,sy=None,cam=False,spread=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=srgb(color)[:3]; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    if spread: l.spread=spread
    o=bpy.data.objects.new('a',l); link(o); o.location=loc; look(o,target)
    o.visible_camera=cam
    return o

def card(loc,target,color,strength,w,h):
    m=mat('card','#000000',emit=color,estr=strength)
    nt=m.node_tree; p=nt.nodes['Principled BSDF']; p.inputs['Specular IOR Level'].default_value=0
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeVectorMath'); mp.operation='MULTIPLY'
    mp.inputs[1].default_value=(2/w,2/h,0); ln=nt.nodes.new('ShaderNodeVectorMath'); ln.operation='LENGTH'
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'
    mr.inputs['From Min'].default_value=0.15; mr.inputs['From Max'].default_value=1.15
    mr.inputs['To Min'].default_value=strength*1.35; mr.inputs['To Max'].default_value=0.02
    nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],ln.inputs[0])
    nt.links.new(ln.outputs['Value'],mr.inputs['Value']); nt.links.new(mr.outputs[0],p.inputs['Emission Strength'])
    o=meshobj('card',[(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[(0,1,2,3)],m)
    o.location=loc; look(o,target); o.visible_camera=False; o.visible_shadow=False; o.visible_diffuse=False
    return o

def floor(color='#120a0c',rough=0.35,z=0,bump=0.25,bscale=3,var=None,metal=0):
    m=mat('floor',color,rough=rough,bump=bump,bscale=bscale,var=var,vscale=1.3,metal=metal)
    return meshobj('floor',[(-40,-40,z),(40,-40,z),(40,40,z),(-40,40,z)],[(0,1,2,3)],m,False)

def backdrop(y,color,glow,gx=0,gz=1.4,radius=3.5,strength=1.0):
    m=bpy.data.materials.new('bd'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputMaterial'); em=nt.nodes.new('ShaderNodeEmission')
    geo=nt.nodes.new('ShaderNodeNewGeometry'); sub=nt.nodes.new('ShaderNodeVectorMath'); sub.operation='SUBTRACT'
    sub.inputs[1].default_value=(gx,y,gz); ln=nt.nodes.new('ShaderNodeVectorMath'); ln.operation='LENGTH'
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=0.55; nz.inputs['Detail'].default_value=5
    add=nt.nodes.new('ShaderNodeMath'); add.operation='MULTIPLY_ADD'; add.inputs[1].default_value=2.2; add.inputs[2].default_value=-1.1
    tot=nt.nodes.new('ShaderNodeMath'); tot.operation='ADD'
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHERSTEP'
    mr.inputs['From Min'].default_value=0; mr.inputs['From Max'].default_value=radius
    mr.inputs['To Min'].default_value=1; mr.inputs['To Max'].default_value=0
    mix=nt.nodes.new('ShaderNodeMix'); mix.data_type='RGBA'
    mix.inputs[6].default_value=srgb(color); mix.inputs[7].default_value=srgb(glow)
    L=nt.links.new
    L(geo.outputs['Position'],sub.inputs[0]); L(sub.outputs[0],ln.inputs[0]); L(geo.outputs['Position'],nz.inputs['Vector'])
    L(nz.outputs['Fac'],add.inputs[0]); L(ln.outputs['Value'],tot.inputs[0]); L(add.outputs[0],tot.inputs[1])
    L(tot.outputs[0],mr.inputs['Value']); L(mr.outputs[0],mix.inputs[0]); L(mix.outputs[2],em.inputs[0])
    em.inputs[1].default_value=strength; L(em.outputs[0],out.inputs[0])
    return meshobj('bd',[(-30,y,-8),(30,y,-8),(30,y,25),(-30,y,25)],[(0,1,2,3)],m,False)

# ---------- ingredients ----------
def petal_mesh(m,size=0.4,cup=0.5,curl=0.25,ruffle=0.03,nu=16,nv=16,pointed=False):
    V=[];F=[]; ph=R.random()*9
    for j in range(nv+1):
        v=j/nv
        if pointed: hw=math.sin(math.pi*min(1,v*0.96+0.02))**0.9*0.28
        else: hw=(0.08+0.62*math.sin(min(1,v*0.82)*math.pi/1.64)**0.9)*(1 if v<0.8 else math.sqrt(max(0.02,1-((v-0.8)/0.205)**2)))
        for i in range(nu+1):
            u=i/nu*2-1
            x=u*hw; y=v
            z=cup*(u*u)*hw+cup*0.45*(v-0.5)**2+curl*max(0,v-0.7)**2*3.5*(0.4+abs(u))
            z+=ruffle*math.sin(u*7+ph)*v*v+0.04*noise.noise(Vector((u*2+ph,v*2,ph)))
            V.append((x*size,(y-0.5)*size,z*size))
    for j in range(nv):
        for i in range(nu):
            a=j*(nu+1)+i;F.append((a,a+1,a+nu+2,a+nu+1))
    o=meshobj('petal',V,F,m)
    so=o.modifiers.new('s','SOLIDIFY'); so.thickness=size*0.012
    return o

def rose_mats(base='#8e0f24',var='#4d0714'):
    return mat('rose',base,rough=0.62,var=var,vscale=3,sss=0.15,bump=0.15,bscale=40,spec=0.25)

def petals(m,count,xr,yr,z=0.04,size=(0.28,0.48),tilt=0.5):
    for _ in range(count):
        p=petal_mesh(m,R.uniform(*size),cup=R.uniform(.3,.8),curl=R.uniform(0,.35))
        zz=R.uniform(*z) if isinstance(z,tuple) else z
        place(p,(R.uniform(*xr),R.uniform(*yr),zz),(R.uniform(-tilt,tilt),R.uniform(-tilt,tilt),R.uniform(0,6.3)))

def rose(loc,m,scale=1.0,rot=(0,0,0)):
    g=empty(); ga=2.39996
    for i in range(42):
        t=i/41
        size=0.22+0.40*t
        p=petal_mesh(m,size,cup=1.25-0.75*t,curl=0.05+0.28*t,ruffle=0.025)
        opening=math.radians(84-66*t**1.2)
        a=i*ga
        M=Matrix.Rotation(a,4,'Z')@Matrix.Translation((0,0.015+0.17*t,0.16*(1-t)))@Matrix.Rotation(opening,4,'X')@Matrix.Translation((0,size*0.45,0))
        p.matrix_world=M; p.parent=g
    return place(g,loc,rot,scale)

def jasmine(loc,scale=1,rot=(0,0,0)):
    g=empty(); w=mat('jas','#f4ecdc',rough=0.55,sss=0.3,spec=0.3)
    c=mat('jasc','#d9a93a',rough=0.5)
    n=R.choice([5,5,6])
    for i in range(n):
        p=petal_mesh(w,0.2,cup=0.3,curl=-0.1,ruffle=0.01,nu=8,nv=10,pointed=True)
        p.matrix_world=Matrix.Rotation(i*2*math.pi/n+R.uniform(-.1,.1),4,'Z')@Matrix.Rotation(R.uniform(.12,.35),4,'X')@Matrix.Translation((0,0.1,0))
        p.parent=g
    s=ball((0,0,0.015),0.026,c); s.parent=g
    return place(g,loc,rot,scale)

def leaf(loc,rot,size=0.6,color='#1d3a22'):
    m=mat('leaf',color,rough=0.45,var='#0e2013',bump=0.35,bscale=14,sss=0.05)
    p=petal_mesh(m,size,cup=0.55,curl=0.1,ruffle=0.012,pointed=True)
    st=tube([(0,-size*0.55,0),(0,0,size*0.05),(0,size*0.45,size*0.04)],size*0.008,mat('mid','#4d6a32',rough=.6))
    st.parent=p
    return place(p,loc,rot)

def tube(pts,r,m,taper=False):
    cu=bpy.data.curves.new('cu','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; cu.use_fill_caps=True
    sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for i,(p,bp) in enumerate(zip(pts,sp.bezier_points)):
        bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
        if taper: bp.radius=0.35 if i in (0,len(pts)-1) else 1
    o=bpy.data.objects.new('tube',cu); link(o); cu.materials.append(m); return o

def sprig(base,tip,n=14,size=0.34,color='#24432a'):
    b,t=Vector(base),Vector(tip); mid=(b+t)/2+Vector((R.uniform(-.2,.2),R.uniform(-.2,.2),R.uniform(.05,.25)))
    tube([b,mid,t],0.012,mat('stem','#3a3a1e',rough=0.6),True)
    d=(t-b); ang=math.atan2(d.y,d.x)-math.pi/2
    for i in range(n):
        f=(i+1)/n
        p=b.lerp(mid,f*2) if f<.5 else mid.lerp(t,(f-.5)*2)
        side=1 if i%2 else -1; a=ang-side*R.uniform(.6,1.2); s=size*R.uniform(.7,1.1)*(1-.3*f)
        leaf(p+Vector((-math.sin(a),math.cos(a),0))*s*0.5,(R.uniform(-.3,.5),side*R.uniform(-.3,.3),a),s,color)

def ball(loc,r,m,disp=0,dscale=1,sub=4,scale=(1,1,1)):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
    off=Vector((R.random()*20,R.random()*20,R.random()*20))
    for v in bm.verts:
        if disp: v.co*=1+disp*noise.noise(v.co*(dscale/r)+off)
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=True
    me.materials.append(m); o=bpy.data.objects.new('b',me); link(o)
    return place(o,loc,(R.random()*6,R.random()*6,R.random()*6),scale)

def pepper(count,xr,yr,z=0.06,r=(0.05,0.075)):
    m=mat('pep','#1c1410',rough=0.6,var='#3a2a1e',vscale=18,bump=0.5,bscale=25)
    for _ in range(count):
        s=R.uniform(*r); ball((R.uniform(*xr),R.uniform(*yr),z if z else s),s,m,disp=0.22,dscale=3.2)

def fruit(loc,r=0.42,color='#b7a51c',var='#6f8419'):
    m=mat('peel',color,rough=0.38,var=var,vscale=1.8,bump=0.55,bscale=28/ (r/0.42))
    o=ball(loc,r,m,disp=0.03,dscale=1,sub=5,scale=(1,1,0.94))
    o.rotation_euler=(R.uniform(-.2,.2),R.uniform(-.2,.2),R.random()*6)
    ball((loc[0],loc[1],loc[2]+r*0.93),r*0.07,mat('nub','#4c4a14',rough=.7),disp=.2,dscale=2,sub=2)
    return o

def citrus_slice(loc,r=0.4,rot=(0,0,0),pulp='#e5a91d',rind='#c9a411'):
    g=empty(); th=r*0.16
    def disc(rr,z0,z1,m):
        o=loft(rounded(z0,z1,rr,rr,min(th*0.18,0.015),3),m,seg=72); o.parent=g
    disc(r,0,th,mat('rind',rind,rough=0.4,bump=0.4,bscale=60))
    disc(r*0.925,th*0.5,th*1.03,mat('pith','#d9c887',rough=0.6,sss=0.2))
    pm=mat('pulp',pulp,rough=0.12,var='#f6cf55',vscale=22,bump=0.9,bscale=22,trans=0.25,emit=pulp,estr=0.05)
    n=10
    for i in range(n):
        a0=i*2*math.pi/n+0.035; a1=(i+1)*2*math.pi/n-0.035+R.uniform(-.02,.02)
        pts=[(r*0.09*math.cos((a0+a1)/2),r*0.09*math.sin((a0+a1)/2))]
        for k in range(9):
            a=a0+(a1-a0)*k/8; rr=r*0.865*(1-0.07*abs(k/4-1)**3+R.uniform(-.012,.012))
            pts.append((rr*math.cos(a),rr*math.sin(a)))
        c=len(pts); V=[(x,y,th*0.9) for x,y in pts]+[(x,y,th*1.075) for x,y in pts]
        F=[tuple(range(c-1,-1,-1)),tuple(range(c,2*c))]+[(k,(k+1)%c,(k+1)%c+c,k+c) for k in range(c)]
        o=meshobj('seg',V,F,pm,False); b=o.modifiers.new('b','BEVEL'); b.width=r*0.012; b.segments=2; o.parent=g
    return place(g,loc,rot)

def vanilla(p0,p1,bend=0.25,r=0.035):
    a,b=Vector(p0),Vector(p1); side=(b-a).orthogonal().normalized()
    side=Vector((-(b-a).y,(b-a).x,0)).normalized()
    m=mat('van','#24130b',rough=0.38,var='#3d2212',vscale=9,bump=0.8,bscale=30)
    pts=[a,a.lerp(b,.33)+side*bend*R.uniform(.5,1),a.lerp(b,.68)+side*bend*R.uniform(-.2,.6),b]
    tube(pts,r,m,True)

def wood(loc,length,radius,rot,color='#3a2013',var='#6e4423'):
    m=mat('wood',color,rough=0.55,var=var,vscale=5,bump=0.9,bscale=11)
    V=[];F=[];seg=40;st=24; off=R.random()*30
    for k in range(st+1):
        x=(k/st-.5)*length
        for i in range(seg):
            a=2*math.pi*i/seg
            rr=radius*(1+0.28*noise.noise(Vector((math.cos(a)*2.5+off,math.sin(a)*2.5,x*0.8)))+0.09*noise.noise(Vector((math.cos(a)*9,math.sin(a)*9+off,x*1.5))))
            V.append((x,rr*math.cos(a),rr*math.sin(a)))
    for k in range(st):
        for i in range(seg):
            q=k*seg+i;w=k*seg+(i+1)%seg;F.append((q,q+seg,w+seg,w))
    F.append(tuple(range(seg)));F.append(tuple(range((st+1)*seg-1,st*seg-1,-1)))
    o=meshobj('w',V,F,m,False)
    return place(o,loc,rot)

def resin(loc,r,color='#e08a14'):
    m=mat('resin',color,rough=0.09,trans=0.92,ior=1.54,emit=color,estr=0.09,bump=0.25,bscale=7)
    o=ball(loc,r,m,disp=0.42,dscale=1.3,sub=3,scale=(1,R.uniform(.7,1),R.uniform(.6,.85)))
    for p in o.data.polygons: p.use_smooth=False
    return o

def droplet(loc,r,color='#ffffff',squash=1.0,emit=0):
    m=mat('drop',color,rough=0.0,trans=1,ior=1.35,emit=color if emit else None,estr=emit)
    o=ball(loc,r,m,sub=4,scale=(1,1,squash)); o.rotation_euler=(0,0,0); return o

def lathe(profile,m,seg=64):
    return loft([(z,max(r,0.001),max(r,0.001)) for r,z in profile],m,seg=seg,cap=False)

def vessel(loc,kind='flask',s=1.0,liquid='#c8781a',fill=0.5):
    g=empty(); gm=mat('lab','#ffffff',rough=0.01,trans=1,ior=1.18)
    lm=mat('labliq',liquid,rough=0.0,trans=1,ior=1.34,emit=liquid,estr=0.16)
    if kind=='flask':
        P=[(0.02,0),(0.42,0.012),(0.47,0.07),(0.44,0.18),(0.14,0.82),(0.12,0.95),(0.12,1.22),(0.15,1.25)]
    elif kind=='sphere':
        P=[(0.02,0)]+[(0.44*math.sin(a),0.43-0.43*math.cos(a)) for a in [math.pi*(0.08+0.82*i/22) for i in range(23)]]+[(0.095,0.92),(0.095,1.35),(0.13,1.38)]
    elif kind=='beaker':
        P=[(0.02,0),(0.31,0.01),(0.34,0.05),(0.34,0.85),(0.37,0.9)]
    else:
        P=[(0.02,0),(0.12,0.04),(0.13,0.1),(0.13,1.5),(0.16,1.53)]
    o=lathe(P,gm); o.parent=g
    top=max(z for r,z in P)*fill
    L=[(0.001,0.025)]
    pts=[(r,z) for r,z in P if 0<z<top]
    # radius at the liquid surface
    for (r0,z0),(r1,z1) in zip(P,P[1:]):
        if z0<=top<=z1 and z1>z0: rt=r0+(r1-r0)*(top-z0)/(z1-z0)
    L+= [(max(r-0.012,0.001),max(z,0.025)) for r,z in pts]+[(rt-0.012,top),(0.001,top+0.002)]
    o=lathe(L,lm); o.parent=g
    return place(g,loc,(0,0,0),s)

def dust(n,xr,yr,zr,r=(0.004,0.012),color='#e8c47e',strength=6):
    m=mat('dust','#000000',emit=color,estr=strength)
    for _ in range(n):
        ball((R.uniform(*xr),R.uniform(*yr),R.uniform(*zr)),R.uniform(*r),m,sub=1)

def render(path):
    bpy.context.scene.render.filepath=path
    bpy.ops.render.render(write_still=True)

def iris_flower(loc,scale=1,rot=(0,0,0),color='#6e55b8',var='#3b2778'):
    g=empty(); m=mat('iris',color,rough=0.55,var=var,vscale=7,sss=0.2,spec=0.3)
    y=mat('beard','#e0b23c',rough=0.6)
    for i in range(3):
        a=i*2*math.pi/3
        up=petal_mesh(m,0.5,cup=0.8,curl=-0.05,ruffle=0.045)
        up.matrix_world=Matrix.Rotation(a,4,'Z')@Matrix.Rotation(math.radians(72),4,'X')@Matrix.Translation((0,0.24,0)); up.parent=g
        dn=petal_mesh(m,0.52,cup=0.25,curl=-0.35,ruffle=0.055)
        dn.matrix_world=Matrix.Rotation(a+math.pi/3,4,'Z')@Matrix.Rotation(math.radians(8),4,'X')@Matrix.Translation((0,0.28,0)); dn.parent=g
        t=tube([(0,0.04,0.02),(0,0.16,0.06),(0,0.27,0.02)],0.016,y,True)
        t.rotation_euler=(0,0,a+math.pi/3); t.parent=g
    return place(g,loc,rot,scale)
