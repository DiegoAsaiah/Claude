import bpy, sys, time
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(0,0,1))
bpy.ops.mesh.primitive_plane_add(size=20)
bpy.ops.object.light_add(type='SUN',rotation=(0.8,0.2,0.5)); bpy.context.object.data.energy=4
bpy.ops.object.camera_add(location=(0,-6,2),rotation=(1.35,0,0)); s.camera=bpy.context.object
s.render.resolution_x=540; s.render.resolution_y=960
for eng in sys.argv[sys.argv.index('--')+1:]:
    s.render.engine=eng
    if eng=='CYCLES': s.cycles.samples=16; s.cycles.device='CPU'
    s.render.filepath=f'/tmp/claude-0/s/726547810303/scratchpad/teste_{eng}.png'
    t=time.time()
    try:
        bpy.ops.render.render(write_still=True); print(eng,'OK',round(time.time()-t,1),'s')
    except Exception as e: print(eng,'FALHOU',e)
