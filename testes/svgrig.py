"""svgrig: tiny 2D cut-out rig that emits SVG.

A rig is a tree of Parts. Each Part has a pivot (in parent space), a rotation
in degrees, and an SVG body drawn in its own local space (pivot at 0,0).
Limbs drawn with `limb()` are thick round-capped strokes with an outline,
so two chained parts (upper/lower arm) bend cleanly at the joint.

    torso = Part('torso', (0, -170), body=...)
    up = torso.add(Part('upArm', (0, -95)))
    up.body = limb(0, 0, 0, 58, w=11, fill='#1c3d8c')
    lo = up.add(Part('loArm', (0, 58), body=limb(0, 0, 0, 56, w=10, fill='#5a3326')))
    svg = rig_svg(root, x=500, y=1400, scale=1.0)

render(svg_text, W, H) -> PIL.Image (needs cairosvg).
"""
import io
import math


class Part:
    def __init__(self, name, pivot=(0, 0), body='', rot=0.0, z=0, scale=(1, 1)):
        self.name, self.pivot, self.body, self.rot, self.z = name, pivot, body, rot, z
        self.scale = scale
        self.children = []

    def add(self, p):
        self.children.append(p)
        return p

    def find(self, name):
        if self.name == name:
            return self
        for c in self.children:
            r = c.find(name)
            if r:
                return r
        return None

    def pose(self, **angles):
        for k, v in angles.items():
            p = self.find(k)
            if p is not None:
                p.rot = v
        return self

    def svg(self):
        # children with z<0 go behind the body, others in front
        back = ''.join(c.svg() for c in sorted(self.children, key=lambda c: c.z) if c.z < 0)
        front = ''.join(c.svg() for c in sorted(self.children, key=lambda c: c.z) if c.z >= 0)
        sx, sy = self.scale
        return (f'<g transform="translate({self.pivot[0]:.2f},{self.pivot[1]:.2f}) '
                f'rotate({self.rot:.2f}) scale({sx},{sy})">{back}{self.body}{front}</g>')


def world_point(root, name, pt=(0, 0)):
    """Position of local point `pt` of part `name`, in the root's space (before rig_svg placement)."""
    def walk(p, chain):
        if p.name == name:
            return chain + [p]
        for c in p.children:
            r = walk(c, chain + [p])
            if r:
                return r
        return None
    chain = walk(root, [])
    if not chain:
        raise KeyError(name)
    x, y = pt
    for p in reversed(chain):
        x, y = x * p.scale[0], y * p.scale[1]
        a = math.radians(p.rot)
        x, y = x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a)
        x, y = x + p.pivot[0], y + p.pivot[1]
    return x, y


def limb(x1, y1, x2, y2, w, fill, line='#1a1020', lw=3.0):
    """Round-capped tube with outline (outline stroke under a fill stroke)."""
    d = f'M{x1:.1f},{y1:.1f} L{x2:.1f},{y2:.1f}'
    return (f'<path d="{d}" stroke="{line}" stroke-width="{w + 2 * lw:.1f}" stroke-linecap="round" fill="none"/>'
            f'<path d="{d}" stroke="{fill}" stroke-width="{w:.1f}" stroke-linecap="round" fill="none"/>')


def rig_svg(root, x, y, scale=1.0, flip=False, opacity=1.0):
    fx = -scale if flip else scale
    return (f'<g opacity="{opacity}" transform="translate({x:.1f},{y:.1f}) scale({fx},{scale})">'
            f'{root.svg()}</g>')


def walk_angles(phase, stride=24, knee=38, arm=20, elbow=14):
    """Angles (deg) for a side-view walk facing +x; phase in radians.
    SVG rotation is clockwise, so 'forward' (+x) for a hanging limb is a negative angle."""
    s = math.sin(phase)
    out = {}
    for side, ph in (('L', phase), ('R', phase + math.pi)):
        sp = math.sin(ph)
        out['thigh' + side] = -stride * sp
        # knee bends during swing (leg moving forward) and a little at contact
        swing = max(0.0, math.sin(ph + 1.2))
        out['shin' + side] = 6 + knee * swing
        out['upArm' + side] = arm * sp
        out['loArm' + side] = -(elbow + 8 * max(0.0, -sp))
    out['bob'] = -3.0 * abs(math.cos(phase))
    out['lean'] = 2.0 + 1.0 * s
    return out


def render(svg_body, W, H):
    import cairosvg
    from PIL import Image
    doc = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
           f'viewBox="0 0 {W} {H}">{svg_body}</svg>')
    png = cairosvg.svg2png(bytestring=doc.encode())
    return Image.open(io.BytesIO(png)).convert('RGBA')
