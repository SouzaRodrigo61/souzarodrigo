"""
Reproducible Blender 5.3.1 script for Concept A: Precision Clearing Module.
Generates:
  - public/models/clearing-module.glb
  - public/images/3d/clearing-module.png (converted to webp by pipeline)

Run:
  blender --background --factory-startup --python scripts/blender/build_clearing_module.py
"""
import math
import os
import bpy
import bmesh
from mathutils import Vector

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT_GLB = os.path.join(REPO_ROOT, "public", "models", "clearing-module.glb")
OUT_PNG = os.path.join(REPO_ROOT, "public", "images", "3d", "clearing-module.png")


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def hex_to_linear(hex_str: str):
    h = hex_str.lstrip("#")
    r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    def srgb_to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b), 1.0)


def make_material(name, base_hex, metallic=0.0, roughness=0.5, transmission=0.0, ior=1.45,
                  emission_hex=None, emission_strength=0.0, coat_weight=0.0, coat_roughness=0.1,
                  anisotropic=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = hex_to_linear(base_hex)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = ior
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat_weight
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = coat_roughness
    if "Anisotropic" in bsdf.inputs:
        bsdf.inputs["Anisotropic"].default_value = anisotropic
    if emission_hex and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = hex_to_linear(emission_hex)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def create_rounded_rect_prism(name, width, height, depth, radius, segments=10, bevel_w=0.0, bevel_seg=2):
    """Creates a clean rounded-rectangle prism lying along X (width), Z (height), Y (depth)."""
    bm = bmesh.new()
    hw = width / 2.0 - radius
    hh = height / 2.0 - radius
    corners = [
        (hw, hh, 0.0, math.pi * 0.5),
        (-hw, hh, math.pi * 0.5, math.pi),
        (-hw, -hh, math.pi, math.pi * 1.5),
        (hw, -hh, math.pi * 1.5, math.pi * 2.0),
    ]
    pts = []
    for cx, cz, a0, a1 in corners:
        for i in range(segments + 1):
            t = i / segments
            ang = a0 + (a1 - a0) * t
            x = cx + math.cos(ang) * radius
            z = cz + math.sin(ang) * radius
            if not pts or (abs(pts[-1][0] - x) > 1e-5 or abs(pts[-1][1] - z) > 1e-5):
                pts.append((x, z))

    half_d = depth / 2.0
    v_front = [bm.verts.new((x, -half_d, z)) for (x, z) in pts]
    v_back = [bm.verts.new((x, half_d, z)) for (x, z) in pts]
    bm.verts.ensure_lookup_table()

    # Front (-Y) and Back (+Y) faces
    bm.faces.new(v_front)
    bm.faces.new(list(reversed(v_back)))

    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([v_front[j], v_front[i], v_back[i], v_back[j]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    if bevel_w > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel_w
        mod.segments = bevel_seg
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(32)
        mod.harden_normals = False
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)

    return obj


def create_rounded_rect_ring(name, outer_w, outer_h, thickness, depth, outer_r, segments=10, bevel_w=0.005):
    """Creates a clean hollow rounded-rectangle ring (for the anodized emerald fillet)."""
    bm = bmesh.new()
    inner_w = outer_w - thickness * 2.0
    inner_h = outer_h - thickness * 2.0
    inner_r = max(0.01, outer_r - thickness)

    def ring_pts(w, h, r):
        hw = w / 2.0 - r
        hh = h / 2.0 - r
        corners = [
            (hw, hh, 0.0, math.pi * 0.5),
            (-hw, hh, math.pi * 0.5, math.pi),
            (-hw, -hh, math.pi, math.pi * 1.5),
            (hw, -hh, math.pi * 1.5, math.pi * 2.0),
        ]
        pts = []
        for cx, cz, a0, a1 in corners:
            for i in range(segments):
                ang = a0 + (a1 - a0) * (i / segments)
                pts.append((cx + math.cos(ang) * r, cz + math.sin(ang) * r))
        return pts

    op = ring_pts(outer_w, outer_h, outer_r)
    ip = ring_pts(inner_w, inner_h, inner_r)
    n = len(op)
    hd = depth / 2.0

    of = [bm.verts.new((x, -hd, z)) for (x, z) in op]
    ob = [bm.verts.new((x, hd, z)) for (x, z) in op]
    inf = [bm.verts.new((x, -hd, z)) for (x, z) in ip]
    inb = [bm.verts.new((x, hd, z)) for (x, z) in ip]

    for i in range(n):
        j = (i + 1) % n
        # Front ring face
        bm.faces.new([of[i], of[j], inf[j], inf[i]])
        # Back ring face
        bm.faces.new([ob[j], ob[i], inb[i], inb[j]])
        # Outer wall
        bm.faces.new([of[j], of[i], ob[i], ob[j]])
        # Inner wall
        bm.faces.new([inf[i], inf[j], inb[j], inb[i]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    if bevel_w > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel_w
        mod.segments = 2
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(35)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)

    return obj


def shade_hard_surface(obj, sharp_angle_deg=24):
    """Keeps flat CNC faces optically flat while smoothing only tight bevels."""
    mesh = obj.data
    for poly in mesh.polygons:
        poly.use_smooth = False
    # Add Weighted Normal for crisp planar reflection lines across chamfers
    wn = obj.modifiers.new("WeightedNormal", "WEIGHTED_NORMAL")
    wn.keep_sharp = True
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=wn.name)


def build_clearing_module():
    # Materials matching approved concept art (dark CNC gunmetal + smoked glass + satin emerald)
    mat_housing = make_material(
        "Mat_CNC_Aluminum",
        base_hex="#0F1116",
        metallic=0.88,
        roughness=0.34,
        coat_weight=0.06,
        coat_roughness=0.22,
        anisotropic=0.45,
    )
    mat_cavity = make_material(
        "Mat_Cavity_Anodized",
        base_hex="#07080B",
        metallic=0.35,
        roughness=0.62,
    )
    mat_emerald = make_material(
        "Mat_Emerald_Fillet",
        base_hex="#10B981",
        metallic=0.55,
        roughness=0.24,
        emission_hex="#10B981",
        emission_strength=0.65,
    )
    mat_glass = make_material(
        "Mat_Smoked_Glass",
        base_hex="#181F26",
        metallic=0.04,
        roughness=0.09,
        transmission=0.78,
        ior=1.50,
        coat_weight=0.85,
        coat_roughness=0.06,
    )

    # 1. Outer CNC Housing with bold 45-deg chamfer + stepped recessed aperture
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    housing = bpy.context.active_object
    housing.name = "Housing"
    housing.scale = (1.46, 0.72, 2.38)
    bpy.ops.object.transform_apply(scale=True)

    # Primary architectural 45-degree chamfer
    b1 = housing.modifiers.new("Chamfer", "BEVEL")
    b1.width = 0.072
    b1.segments = 1
    b1.limit_method = "ANGLE"
    b1.angle_limit = math.radians(40)
    bpy.ops.object.modifier_apply(modifier=b1.name)

    # Outer stepped lip cutter
    outer_cut = create_rounded_rect_prism("Cutter_Outer", 0.94, 1.82, 0.22, radius=0.095, segments=6)
    outer_cut.location = (0.0, -0.34, 0.0)

    # Deep inner cavity cutter
    inner_cut = create_rounded_rect_prism("Cutter_Inner", 0.80, 1.66, 0.62, radius=0.075, segments=6)
    inner_cut.location = (0.0, -0.22, 0.0)

    for cutter in (outer_cut, inner_cut):
        bmod = housing.modifiers.new(f"Bool_{cutter.name}", "BOOLEAN")
        bmod.operation = "DIFFERENCE"
        bmod.solver = "EXACT"
        bmod.object = cutter
        bpy.context.view_layer.objects.active = housing
        bpy.ops.object.modifier_apply(modifier=bmod.name)
        bpy.data.objects.remove(cutter, do_unlink=True)

    # Secondary micro-bevel for crisp edge light capture (1 segment keeps GLB < 90KB raw)
    b2 = housing.modifiers.new("MicroBevel", "BEVEL")
    b2.width = 0.008
    b2.segments = 1
    b2.limit_method = "ANGLE"
    b2.angle_limit = math.radians(34)
    b2.use_clamp_overlap = True
    bpy.context.view_layer.objects.active = housing
    bpy.ops.object.modifier_apply(modifier=b2.name)

    housing.data.materials.append(mat_housing)
    shade_hard_surface(housing)

    # 2. Inner dark cavity backing plate (maximizes optical contrast behind smoked glass)
    cavity = create_rounded_rect_prism("CavityBack", 0.78, 1.64, 0.06, radius=0.065, segments=6)
    cavity.location = (0.0, 0.07, 0.0)
    cavity.data.materials.append(mat_cavity)

    # 3. Satin Emerald Anodized Fillet Ring
    fillet = create_rounded_rect_ring(
        "EmeraldFillet",
        outer_w=0.87,
        outer_h=1.74,
        thickness=0.028,
        depth=0.055,
        outer_r=0.085,
        segments=6,
        bevel_w=0.004,
    )
    fillet.location = (0.0, -0.255, 0.0)
    fillet.data.materials.append(mat_emerald)
    shade_hard_surface(fillet)

    # 4. Three Concentric Smoked Optical Glass Blades (nested & telescoping forward on scroll)
    # Named Blade_1 (outer), Blade_2 (middle), Blade_3 (inner)
    blades_spec = [
        ("Blade_1", 0.68, 1.52, 0.12, 0.030, -0.14),
        ("Blade_2", 0.54, 1.34, 0.12, 0.026, -0.19),
        ("Blade_3", 0.40, 1.16, 0.12, 0.022, -0.24),
    ]
    blades = []
    for name, w, h, d, r, y_pos in blades_spec:
        blade = create_rounded_rect_prism(name, w, h, d, radius=r, segments=6, bevel_w=0.010, bevel_seg=1)
        blade.location = (0.0, y_pos, 0.0)
        blade.data.materials.append(mat_glass)
        shade_hard_surface(blade)
        blades.append(blade)

    return [housing, cavity, fillet] + blades


def export_glb(objects):
    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=False,
        export_normals=True,
        export_draco_mesh_compression_enable=False,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"Exported {OUT_GLB} ({size_kb:.1f} KB)")


def render_fallback_still():
    os.makedirs(os.path.dirname(OUT_PNG), exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 960
    scene.render.resolution_y = 1120
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.film_transparent = True

    # Dark studio background matching #050507
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = hex_to_linear("#050507")
    bg.inputs["Strength"].default_value = 1.0

    # Key softbox (steep upper-left cool neutral catching top chamfer & crisp metal sheen)
    key_data = bpy.data.lights.new("KeyLight", type="AREA")
    key_data.energy = 72.0
    key_data.size = 1.8
    key_data.color = (0.94, 0.96, 1.0)
    key = bpy.data.objects.new("KeyLight", key_data)
    bpy.context.collection.objects.link(key)
    key.location = (-3.2, -2.0, 4.4)
    direction = Vector((0.0, 0.0, 0.0)) - key.location
    key.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    # Controlled dark-emerald grazing rim light on the right aluminum side face
    rim_data = bpy.data.lights.new("EmeraldRim", type="AREA")
    rim_data.energy = 26.0
    rim_data.size = 1.6
    rim_data.color = (0.06, 0.72, 0.50)
    rim = bpy.data.objects.new("EmeraldRim", rim_data)
    bpy.context.collection.objects.link(rim)
    rim.location = (3.8, 0.3, 1.4)
    rim.rotation_euler = (Vector((0.0, 0.0, 0.0)) - rim.location).to_track_quat("-Z", "Y").to_euler()

    # Crisp front-left catchlight to reveal the 3 nested smoked glass bevel rims
    fill_data = bpy.data.lights.new("GlassFill", type="AREA")
    fill_data.energy = 65.0
    fill_data.size = 0.9
    fill_data.color = (0.90, 0.95, 1.0)
    fill = bpy.data.objects.new("GlassFill", fill_data)
    bpy.context.collection.objects.link(fill)
    fill.location = (-1.4, -3.6, 1.6)
    fill.rotation_euler = (Vector((0.0, 0.0, 0.0)) - fill.location).to_track_quat("-Z", "Y").to_euler()

    # 85mm architectural product camera at 3/4 view matching concept art (front + right flank + top visible)
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.lens = 85.0
    cam = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (2.65, -6.55, 1.65)
    cam.rotation_euler = (Vector((0.0, 0.0, -0.02)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    # Filmic / AgX look
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = -0.35

    scene.render.filepath = OUT_PNG
    bpy.ops.render.render(write_still=True)
    print(f"Rendered {OUT_PNG}")


def main():
    reset_scene()
    objs = build_clearing_module()
    export_glb(objs)
    render_fallback_still()


if __name__ == "__main__":
    main()
