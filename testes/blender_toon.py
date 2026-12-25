"""Helpers for headless Blender (pip `bpy`) toon renders: Eevee + Freestyle outlines.

    import blender_toon as bt
    bt.reset(); m = bt.mat('wall', (0.2, 0.08, 0.18)); bt.box((0, 0, 1), (4, 0.2, 2), m)
    bt.area((0, -3, 2), (1.57, 0, 0), (1, 0.4, 0.8), 500, 3)
    bt.camera((5, -6, 1.2), (0, 0, 2), lens=25)
    bt.render('out.png', 1080, 1920, line_px=2.2, line_color=(0.12, 0.05, 0.18))

Notes learned the hard way:
- Use view_transform 'Standard' and emission strength <= ~2 with saturated colours;
  stronger emission clips to white. Add bloom in post (Eevee Next has no bloom).
- Thin emissive strips get covered by Freestyle lines: put them in a collection and
  pass it as `no_lines` so the lineset excludes it.
- Area lights shine along local -Z: rotation x=+90deg points them at +Y.
"""
import math
import bpy
from mathutils import Vector

D = bpy.data


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene


def mat(name, color, rough=0.6, emit=None, strength=0.0):
    m = D.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough
    if emit:
        nt.nodes.remove(b)
        e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*emit, 1); e.inputs[1].default_value = strength
        nt.links.new(e.outputs[0], nt.nodes['Material Output'].inputs[0])
    return m


def box(loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o = bpy.context.object
    o.scale = [s / 2 for s in size]; o.data.materials.append(m); return o


def area(loc, rot, color, energy, size):
    l = D.lights.new('area', 'AREA'); l.color = color; l.energy = energy; l.size = size
    o = D.objects.new('area', l); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = rot; return o


def camera(loc, target, lens=35, dof_dist=None, fstop=2.8):
    sc = bpy.context.scene
    c = D.cameras.new('cam'); c.lens = lens; o = D.objects.new('cam', c); sc.collection.objects.link(o); sc.camera = o
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if dof_dist:
        c.dof.use_dof = True; c.dof.focus_distance = dof_dist; c.dof.aperture_fstop = fstop
    return o


def render(out, w, h, samples=32, line_px=2.0, line_color=(0.1, 0.05, 0.15), no_lines=None, exposure=0.0):
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x = w; sc.render.resolution_y = h
    sc.eevee.taa_render_samples = samples
    try:
        sc.eevee.use_raytracing = True
    except AttributeError:
        pass
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = exposure
    if line_px:
        sc.render.use_freestyle = True; sc.render.line_thickness_mode = 'ABSOLUTE'
        sc.render.line_thickness = line_px * w / 1080
        fs = sc.view_layers[0].freestyle_settings
        ls = fs.linesets[0] if len(fs.linesets) else fs.linesets.new('lines')
        if ls.linestyle is None:
            ls.linestyle = D.linestyles.new('style')
        ls.linestyle.color = line_color
        ls.select_by_visibility = True; ls.select_silhouette = True; ls.select_border = True; ls.select_crease = True
        if no_lines is not None:
            ls.select_by_collection = True; ls.collection = no_lines; ls.collection_negation = 'EXCLUSIVE'
    sc.render.filepath = out
    bpy.ops.render.render(write_still=True)
