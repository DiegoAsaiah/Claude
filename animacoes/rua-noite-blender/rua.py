import bpy, random, math, sys
from mathutils import Vector
random.seed(7)
args = sys.argv[sys.argv.index('--')+1:]
OUT, W, H, SAMPLES = args[0], int(args[1]), int(args[2]), int(args[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
C = bpy.data

def mat(name, color=(0.5,0.5,0.5), rough=0.5, metal=0, emit=None, strength=0):
    m = C.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color,1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit,1)
        b.inputs['Emission Strength'].default_value = strength
    return m

def box(loc, size, m, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.scale = (size[0]/2,size[1]/2,size[2]/2)
    o.data.materials.append(m); return o

def cyl(loc, r, d, m, rot=(0,0,0), v=24):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=v)
    o = bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

def sph(loc, r, m, scale=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=32, ring_count=16)
    o = bpy.context.object; o.scale = scale; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

# --- asfalto molhado com poças
asf = C.materials.new('asfalto'); asf.use_nodes = True
nt = asf.node_tree; N = nt.nodes; L = nt.links
bs = N['Principled BSDF']
noise = N.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 0.35; noise.inputs['Detail'].default_value = 6
ramp = N.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.48; ramp.color_ramp.elements[1].position = 0.56
L.new(noise.outputs['Fac'], ramp.inputs['Fac'])
mr = N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 0.55; mr.inputs['To Max'].default_value = 0.04
L.new(ramp.outputs['Color'], mr.inputs['Value']); L.new(mr.outputs['Result'], bs.inputs['Roughness'])
grain = N.new('ShaderNodeTexNoise'); grain.inputs['Scale'].default_value = 80
cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = (0.012,0.012,0.014,1); cr.color_ramp.elements[1].color = (0.05,0.05,0.055,1)
L.new(grain.outputs['Fac'], cr.inputs['Fac']); L.new(cr.outputs['Color'], bs.inputs['Base Color'])
bump = N.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.15
L.new(grain.outputs['Fac'], bump.inputs['Height']); L.new(bump.outputs['Normal'], bs.inputs['Normal'])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0,10,0)); g = bpy.context.object; g.scale=(7,60,1); g.data.materials.append(asf)

calc = mat('calcada', (0.16,0.15,0.14), 0.75)
meio = mat('meiofio', (0.3,0.29,0.27), 0.7)
faixa = mat('faixa', (0.7,0.68,0.6), 0.6)
for s in (-1,1):
    box((s*5.0,10,0.09),(3.2,60,0.18),calc)
    box((s*3.42,10,0.09),(0.16,60,0.19),meio)
for y in range(-4,40,4):
    box((0,y,0.005),(0.14,1.8,0.01),faixa)

# --- prédios com janelas
paredes = [mat('p1',(0.22,0.16,0.12),0.85), mat('p2',(0.12,0.13,0.15),0.8), mat('p3',(0.3,0.27,0.22),0.85), mat('p4',(0.08,0.09,0.1),0.7)]
jan_on = [mat('jq',(1,0.6,0.3),0.3,emit=(1,0.55,0.25),strength=6), mat('jf',(0.6,0.8,1),0.3,emit=(0.5,0.75,1),strength=4)]
jan_off = mat('joff',(0.02,0.025,0.03),0.08,metal=0.2)
batente = mat('bat',(0.05,0.05,0.05),0.6)
y = -3
while y < 45:
    for s in (-1,1):
        w = random.uniform(5,9); h = random.uniform(7,22); d = 8
        x = s*(6.6+d/2)
        box((x, y+w/2, h/2),(d, w-0.15, h), random.choice(paredes))
        fx = s*6.58
        for zz in [z*2.6+2.2 for z in range(int((h-1.5)/2.6))]:
            for yy in [y+0.9+k*1.5 for k in range(int((w-1.2)/1.5))]:
                on = random.random()<0.35
                box((fx, yy+0.45, zz),(0.06,0.9,1.3), random.choice(jan_on) if on else jan_off)
                box((fx-s*0.0, yy+0.45, zz-0.72),(0.25,1.1,0.1), batente)
        # toldo / marquise térrea
        if random.random()<0.6:
            box((s*6.0, y+w/2, 3.2),(1.3, w*0.7, 0.12), mat('toldo',(random.random()*0.4,0.08,0.06),0.6))
    y += w

# --- letreiro neon
neon = mat('neon',(1,0.1,0.6),0.3,emit=(1,0.08,0.55),strength=25)
neon2 = mat('neon2',(0.1,1,0.9),0.3,emit=(0.05,1,0.85),strength=20)
box((-6.4,7.5,4.6),(0.08,2.6,0.16),neon); box((-6.4,7.5,5.4),(0.08,2.6,0.16),neon)
box((-6.4,6.25,5.0),(0.08,0.16,0.95),neon); box((-6.4,8.75,5.0),(0.08,0.16,0.95),neon)
box((6.45,15,3.9),(0.08,0.16,1.6),neon2); box((6.45,15.7,3.9),(0.08,0.16,1.6),neon2)
for nx,ny,nz,col in ((-6.0,7.5,5.0,(1,0.1,0.6)),(6.0,15.3,3.9,(0.05,1,0.85))):
    bpy.ops.object.light_add(type='AREA', location=(nx,ny,nz), rotation=(0, math.pi/2 if nx<0 else -math.pi/2,0))
    l=bpy.context.object; l.data.energy=180; l.data.size=2.4; l.data.color=col

# --- postes com luz quente
ferro = mat('ferro',(0.03,0.03,0.035),0.4,metal=0.8)
lampm = mat('lamp',(1,0.8,0.5),0.2,emit=(1,0.7,0.4),strength=60)
def poste(x,y,s):
    cyl((x,y,3.0),0.08,6.0,ferro)
    cyl((x-s*0.6,y,6.0),0.05,1.2,ferro,rot=(0,math.pi/2,0))
    box((x-s*1.2,y,5.92),(0.5,0.25,0.12),ferro)
    box((x-s*1.2,y,5.85),(0.4,0.18,0.03),lampm)
    bpy.ops.object.light_add(type='SPOT', location=(x-s*1.2,y,5.8))
    l=bpy.context.object; l.data.energy=2200; l.data.spot_size=math.radians(110); l.data.spot_blend=0.6
    l.data.color=(1,0.72,0.42); l.data.shadow_soft_size=0.15
for (x,y,s) in ((3.7,4,1),(-3.7,13,-1),(3.7,22,1),(-3.7,31,-1)):
    poste(x,y,s)

# --- fios entre postes
fio = mat('fio',(0.01,0.01,0.01),0.5)
def fio_curva(p0,p1,sag):
    cu = C.curves.new('fio','CURVE'); cu.dimensions='3D'; cu.bevel_depth=0.012
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(1)
    for i,p in enumerate((p0,p1)):
        bp=sp.bezier_points[i]; bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
    mid = (Vector(p0)+Vector(p1))/2; 
    sp.bezier_points[0].handle_right_type='FREE'; sp.bezier_points[1].handle_left_type='FREE'
    sp.bezier_points[0].handle_right = mid+Vector((0,0,-sag)); sp.bezier_points[1].handle_left = mid+Vector((0,0,-sag))
    o = C.objects.new('fio',cu); sc.collection.objects.link(o); cu.materials.append(fio)
fio_curva((3.7,4,5.7),(-3.7,13,5.7),1.0); fio_curva((-3.7,13,5.5),(3.7,22,5.5),1.2); fio_curva((3.7,22,5.8),(-3.7,31,5.8),0.9)
fio_curva((3.7,4,5.4),(6.6,9,8),0.6)

# --- objetos na calçada
lixo = mat('lixeira',(0.05,0.2,0.08),0.5)
for (x,y) in ((4.5,7),(4.9,7.6),(-4.6,18)):
    cyl((x,y,0.6),0.32,0.85,lixo,v=16)
caixa = mat('caixa',(0.35,0.25,0.15),0.9)
box((-4.8,10.2,0.38),(0.6,0.6,0.4),caixa); box((-4.6,10.6,0.7),(0.5,0.45,0.35),caixa,rot=(0,0,0.3))
banco = mat('banco',(0.25,0.14,0.07),0.7)
box((4.6,12,0.6),(0.5,2.2,0.08),banco); box((4.85,12,0.95),(0.06,2.2,0.5),banco)
for yy in (11.1,12.9): box((4.6,yy,0.38),(0.4,0.08,0.4),ferro)
# carro parado (bloco simples)
carro = mat('carro',(0.35,0.03,0.03),0.2,metal=0.6)
vidro = mat('vidro',(0.01,0.01,0.015),0.02)
box((-2.4,24,0.75),(1.8,4.2,0.8),carro); box((-2.4,24.3,1.45),(1.6,2.2,0.65),vidro)
for (dx,dy) in ((-0.9,-1.4),(0.9,-1.4),(-0.9,1.4),(0.9,1.4)):
    cyl((-2.4+dx,24+dy,0.35),0.35,0.25,mat('pneu',(0.01,0.01,0.01),0.8),rot=(0,math.pi/2,0))
farol = mat('farol',(1,0.1,0.05),0.2,emit=(1,0.05,0.02),strength=15)
box((-3.0,21.88,0.85),(0.4,0.05,0.12),farol); box((-1.8,21.88,0.85),(0.4,0.05,0.12),farol)

# --- personagem stickman (cabeça redonda, contorno, olhos brancos)
pele = mat('pele',(0.55,0.36,0.24),0.5)
roupa = mat('moletom',(0.08,0.14,0.32),0.8)
calca = mat('calca',(0.05,0.05,0.06),0.8)
branco = mat('olho',(0.95,0.95,0.95),0.3)
preto = mat('pupila',(0.0,0.0,0.0),0.2)
cab = mat('cabelo',(0.02,0.015,0.01),0.6)
px, py = 0.6, 4.6
sph((px,py,1.62),0.27,pele)
sph((px,py+0.02,1.74),0.275,cab,scale=(1,1,0.75))
for ex in (-0.09,0.09):
    sph((px+ex,py-0.235,1.63),0.055,branco,scale=(1,0.5,1.2))
    sph((px+ex*1.05,py-0.27,1.62),0.025,preto)
cyl((px,py,1.08),0.17,0.62,roupa)
sph((px,py,1.38),0.18,roupa)
for s in (-1,1):
    cyl((px+s*0.24,py+0.03,1.07),0.055,0.55,roupa,rot=(0,s*0.18,0))
    sph((px+s*0.29,py+0.04,0.79),0.06,pele)
    cyl((px+s*0.09,py,0.42),0.07,0.75,calca)
    box((px+s*0.09,py-0.06,0.05),(0.13,0.3,0.1),calca)
# contorno (solidify invertido) nos objetos do personagem
cont = mat('contorno',(0,0,0),1); cont.use_backface_culling = True
for o in list(sc.objects):
    if o.type=='MESH' and o.data.materials and o.data.materials[0].name in ('pele','moletom','calca','cabelo'):
        o.data.materials.append(cont)
        mod = o.modifiers.new('cont','SOLIDIFY'); mod.thickness=0.012; mod.offset=1; mod.use_flip_normals=True; mod.material_offset=1

# --- neblina em volume
bpy.ops.mesh.primitive_cube_add(location=(0,18,6)); v = bpy.context.object; v.scale=(13,30,7)
vm = C.materials.new('neblina'); vm.use_nodes=True; vn=vm.node_tree.nodes; vn.remove(vn['Principled BSDF'])
vs = vn.new('ShaderNodeVolumePrincipled'); vs.inputs['Density'].default_value=0.018; vs.inputs['Anisotropy'].default_value=0.4
vm.node_tree.links.new(vs.outputs['Volume'], vn['Material Output'].inputs['Volume']); v.data.materials.append(vm)

# --- céu noturno + lua fria
w = C.worlds.new('noite'); sc.world = w; w.use_nodes=True
w.node_tree.nodes['Background'].inputs['Color'].default_value=(0.006,0.01,0.025,1)
w.node_tree.nodes['Background'].inputs['Strength'].default_value=1.0
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(55),0,math.radians(200)))
sun=bpy.context.object; sun.data.energy=0.08; sun.data.color=(0.6,0.7,1); sun.data.angle=math.radians(1)

# --- câmera 9:16 baixa
bpy.ops.object.camera_add(location=(1.6,-1.6,1.15))
cam = bpy.context.object; sc.camera = cam
cam.data.lens = 26; cam.data.sensor_width = 36
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = 6.4; cam.data.dof.aperture_fstop = 4.0
look = Vector((-0.3,12,2.3)) - cam.location
cam.rotation_euler = look.to_track_quat('-Z','Y').to_euler()

r = sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=H; r.filepath=OUT
sc.cycles.device='CPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
sc.cycles.max_bounces=6; sc.cycles.volume_bounces=1; sc.cycles.volume_step_rate=4
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=0.3
bpy.ops.render.render(write_still=True)
print('PRONTO', OUT)
