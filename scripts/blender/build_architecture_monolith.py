"""
Reproducible Blender 5.3.1 script for Concept B: Layered Architecture Monolith.
Generates:
  - public/models/architecture-monolith.glb
  - public/images/3d/architecture-monolith.png (converted to webp by pipeline)

Run:
  blender --background --factory-startup --python scripts/blender/build_architecture_monolith.py
"""
import math
import os
import bpy
import bmesh
from mathutils import Vector

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT_GLB = os.path.join(REPO_ROOT, "public", "models", "architecture-monolith.glb")
OUT_PNG = os.path.join(REPO_ROOT, "public", "images", "3d", "architecture-monolith.png")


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
                  emission_hex=None, emission_strength=0.0, coat_weight=0.0, coat_roughness=0.1):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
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
    if emission_hex and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = hex_to_linear(emission_hex)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_bevel(obj, width=0.010, segments=2, angle_deg=35):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(angle_deg)
    mod.use_clamp_overlap = True
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def shade_smooth_with_angle(obj, angle_deg=35):
    for poly in obj.data.polygons:
        poly.use_smooth = True
    mod = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
    mod.split_angle = math.radians(angle_deg)
    mod.use_edge_angle = True
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def create_ceramic_slab(name, z_pos, mat_ceramic, mat_groove):
    """
    Creates a dark graphite ceramic slab (2.2 x 2.2 x 0.082) with crisp raised architectural
    tile blocks on top, producing true geometric milled grooves matching the concept art.
    """
    size = 2.20
    base_h = 0.066
    tile_h = 0.018
    gap = 0.016
    border = 0.085

    # Base monolithic ceramic substrate
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    base = bpy.context.active_object
    base.name = name
    base.scale = (size, size, base_h)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(base, width=0.011, segments=2)

    # Perimeter rim frame (4 thin strips framing the milled interior field)
    parts = [base]
    rim_w = border - gap
    rim_z = base_h / 2.0 + tile_h / 2.0
    rim_len = size - 0.02
    rim_specs = [
        (0.0, size / 2.0 - rim_w / 2.0 - 0.01, rim_len, rim_w),
        (0.0, -(size / 2.0 - rim_w / 2.0 - 0.01), rim_len, rim_w),
        (size / 2.0 - rim_w / 2.0 - 0.01, 0.0, rim_w, rim_len - 2 * rim_w),
        (-(size / 2.0 - rim_w / 2.0 - 0.01), 0.0, rim_w, rim_len - 2 * rim_w),
    ]
    for idx, (rx, ry, rw, rd) in enumerate(rim_specs):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(rx, ry, rim_z))
        r = bpy.context.active_object
        r.scale = (rw, rd, tile_h)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(r, width=0.004, segments=1)
        parts.append(r)

    # Interior architectural tile grid matching the asymmetric rectilinear pattern in concept art
    # Coordinates inside [-inner, +inner] where inner = size/2 - border
    inner = size / 2.0 - border
    # Define modular tiles (x0, y0, x1, y1) in normalized [-1, 1] space
    tiles_norm = [
        # Top-left quadrant
        (-1.0, 0.34, -0.34, 1.0),
        (-0.34, 0.34, 0.34, 1.0),
        (0.34, 0.34, 1.0, 1.0),
        # Mid row (asymmetric center hub + flanking circuit rectangles)
        (-1.0, -0.34, -0.42, 0.34),
        (-0.42, -0.34, 0.42, 0.34),
        (0.42, -0.34, 1.0, 0.34),
        # Bottom row
        (-1.0, -1.0, -0.18, -0.34),
        (-0.18, -1.0, 0.46, -0.34),
        (0.46, -1.0, 1.0, -0.34),
    ]

    for (nx0, ny0, nx1, ny1) in tiles_norm:
        x0 = nx0 * inner + gap / 2.0
        x1 = nx1 * inner - gap / 2.0
        y0 = ny0 * inner + gap / 2.0
        y1 = ny1 * inner - gap / 2.0
        tw = x1 - x0
        td = y1 - y0
        cx = (x0 + x1) / 2.0
        cy = (y0 + y1) / 2.0
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(cx, cy, rim_z))
        tile = bpy.context.active_object
        tile.scale = (tw, td, tile_h)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(tile, width=0.004, segments=1)
        parts.append(tile)

    # Join all ceramic parts into one clean mesh per layer
    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = base
    bpy.ops.object.join()

    base.location = (0.0, 0.0, z_pos)
    base.data.materials.append(mat_ceramic)
    shade_smooth_with_angle(base, 35)
    return base


def create_acrylic_slab(name, edge_name, z_pos, mat_acrylic, mat_edge):
    """Creates a frosted translucent acrylic slab + dedicated thin edge-lit perimeter rim,
    both with local origin cleanly centered at (0,0,0) before positioning at z_pos."""
    size = 2.20
    thick = 0.078

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    slab = bpy.context.active_object
    slab.name = name
    slab.scale = (size, size, thick)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(slab, width=0.011, segments=2)
    slab.data.materials.append(mat_acrylic)
    shade_smooth_with_angle(slab, 35)
    slab.location = (0.0, 0.0, z_pos)

    # Thin outer edge-lit strip hugging the lower-outer perimeter (drives the active color glow!)
    bm = bmesh.new()
    outer = size / 2.0 + 0.0025
    inner = size / 2.0 - 0.014
    h = thick * 0.42
    z0 = -thick * 0.46
    z1 = z0 + h

    op = [(outer, outer), (-outer, outer), (-outer, -outer), (outer, -outer)]
    ip = [(inner, inner), (-inner, inner), (-inner, -inner), (inner, -inner)]
    ob = [bm.verts.new((x, y, z0)) for (x, y) in op]
    ot = [bm.verts.new((x, y, z1)) for (x, y) in op]
    ib = [bm.verts.new((x, y, z0)) for (x, y) in ip]
    it = [bm.verts.new((x, y, z1)) for (x, y) in ip]

    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new([ob[i], ob[j], ot[j], ot[i]])
        bm.faces.new([ot[i], ot[j], it[j], it[i]])
        bm.faces.new([ob[j], ob[i], ib[i], ib[j]])
        bm.faces.new([ib[j], ib[i], it[i], it[j]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(edge_name)
    bm.to_mesh(mesh)
    bm.free()

    edge = bpy.data.objects.new(edge_name, mesh)
    bpy.context.collection.objects.link(edge)
    edge.location = (0.0, 0.0, z_pos)
    edge.data.materials.append(mat_edge)
    return slab, edge


def build_monolith():
    mat_ceramic_top = make_material(
        "Mat_Ceramic_Graphite",
        base_hex="#23262E",
        metallic=0.22,
        roughness=0.46,
        coat_weight=0.06,
        coat_roughness=0.35,
    )
    mat_ceramic_mid = make_material(
        "Mat_Ceramic_Dark",
        base_hex="#1D2028",
        metallic=0.26,
        roughness=0.44,
        coat_weight=0.08,
        coat_roughness=0.30,
    )
    mat_acrylic_active = make_material(
        "Mat_Frosted_Acrylic_Active",
        base_hex="#475559",
        metallic=0.04,
        roughness=0.24,
        transmission=0.72,
        ior=1.49,
        coat_weight=0.4,
        coat_roughness=0.14,
    )
    mat_acrylic_base = make_material(
        "Mat_Frosted_Acrylic_Base",
        base_hex="#2E323A",
        metallic=0.04,
        roughness=0.28,
        transmission=0.66,
        ior=1.49,
        coat_weight=0.35,
        coat_roughness=0.16,
    )
    mat_edge_active = make_material(
        "Mat_Edge_Active",
        base_hex="#34D399",
        metallic=0.15,
        roughness=0.20,
        emission_hex="#10B981",
        emission_strength=1.8,
    )
    mat_edge_idle = make_material(
        "Mat_Edge_Idle",
        base_hex="#272A33",
        metallic=0.20,
        roughness=0.38,
        emission_hex="#10B981",
        emission_strength=0.0,
    )

    # 4 architectural layers stacked along Z (exploded reference spacing: 0.48)
    l0 = create_ceramic_slab("Layer_0_Client", 0.72, mat_ceramic_top, mat_ceramic_top)
    l1, l1_edge = create_acrylic_slab("Layer_1_Domain", "Layer_1_Edge", 0.24, mat_acrylic_active, mat_edge_active)
    l2 = create_ceramic_slab("Layer_2_Persistence", -0.24, mat_ceramic_mid, mat_ceramic_mid)
    l3, l3_edge = create_acrylic_slab("Layer_3_Ops", "Layer_3_Edge", -0.72, mat_acrylic_base, mat_edge_idle)

    return [l0, l1, l1_edge, l2, l3, l3_edge]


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
    scene.render.resolution_x = 1000
    scene.render.resolution_y = 860
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.film_transparent = True

    world = bpy.data.worlds.new("MonolithWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = hex_to_linear("#050507")
    bg.inputs["Strength"].default_value = 1.0

    # Overhead diffused studio softbox
    top_data = bpy.data.lights.new("TopSoftbox", type="AREA")
    top_data.energy = 280.0
    top_data.size = 4.2
    top_data.color = (0.94, 0.96, 1.0)
    top = bpy.data.objects.new("TopSoftbox", top_data)
    bpy.context.collection.objects.link(top)
    top.location = (-1.6, -1.8, 4.5)
    top.rotation_euler = (Vector((0.0, 0.0, 0.0)) - top.location).to_track_quat("-Z", "Y").to_euler()

    # Subtle grazing rim light to outline ceramic grooves
    rim_data = bpy.data.lights.new("RimLight", type="AREA")
    rim_data.energy = 110.0
    rim_data.size = 3.0
    rim_data.color = (0.85, 0.90, 0.96)
    rim = bpy.data.objects.new("RimLight", rim_data)
    bpy.context.collection.objects.link(rim)
    rim.location = (3.4, -2.2, 2.2)
    rim.rotation_euler = (Vector((0.0, 0.0, 0.0)) - rim.location).to_track_quat("-Z", "Y").to_euler()

    # Subtle internal emerald bounce between Layer 1 and Layer 2 (matching concept art!)
    em_data = bpy.data.lights.new("EmeraldBounce", type="POINT")
    em_data.energy = 22.0
    em_data.shadow_soft_size = 0.65
    em_data.color = (0.08, 0.85, 0.56)
    em = bpy.data.objects.new("EmeraldBounce", em_data)
    bpy.context.collection.objects.link(em)
    em.location = (0.0, -0.25, 0.05)

    # 70mm axonometric 3/4 view matching concept art with comfortable breathing room
    cam_data = bpy.data.cameras.new("MonolithCam")
    cam_data.lens = 70.0
    cam = bpy.data.objects.new("MonolithCam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (5.05, -5.05, 3.65)
    cam.rotation_euler = (Vector((0.0, 0.0, -0.02)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = 0.25

    scene.render.filepath = OUT_PNG
    bpy.ops.render.render(write_still=True)
    print(f"Rendered {OUT_PNG}")


def main():
    reset_scene()
    objs = build_monolith()
    export_glb(objs)
    render_fallback_still()


if __name__ == "__main__":
    main()
