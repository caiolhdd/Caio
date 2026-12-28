"""Tira de cada cena os dados do desenho: cor, sombra, luz própria, normal e distância, sem iluminação de foto.

python -I passes.py <cena> <pasta> <largura> <altura> <t,t,...>
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cenas import *
from bpy_extras.object_utils import world_to_camera_view  # só existe depois do bpy, que vem do kit

# Cor chapada no lugar das fotos de material
CHAPADO = {"concrete_floor": (0.50, 0.53, 0.55), "asphalt": (0.16, 0.20, 0.24), "plastered": (0.80, 0.76, 0.68), "vidro": (0.35, 0.55, 0.62)}
# Quanto a câmera anda de lado durante a cena, em metros. É o que separa as camadas
PASSEIO = {"geral": 2.6, "sistema": 0.5, "ponto": 0.4, "nr1": 0.45, "integracao": 0.4, "fila": 0, "acesso": 0.6, "camera": 0.22, "pela-camera": 0, "cancela": 1.9, "sensores": 1.5, "financeiro": 0, "estoque": 0, "ingresso": 0}

nome, pasta = sys.argv[1:3]
largura, altura = map(int, sys.argv[3:5])
instante, marcas = CENAS[nome]()

for comeco, cor in CHAPADO.items():
    for m in DADOS.materials:
        if m.name == comeco or (comeco != "vidro" and m.name.startswith(comeco)):
            b = m.node_tree.nodes["Principled BSDF"]
            for entrada in ("Base Color", "Normal"):
                for l in list(b.inputs[entrada].links):
                    m.node_tree.links.remove(l)
            b.inputs["Base Color"].default_value = (*cor, 1)
            b.inputs["Transmission Weight"].default_value = 0

# Só o sol, para a sombra ter dois tons
CENA.world.node_tree.nodes["Background"].inputs[1].default_value = 0
for o in CENA.objects:
    if o.type == "LIGHT":
        o.hide_render = True
sol = DADOS.lights.new("sol", "SUN")
sol.energy, sol.angle = 3, 0.01
de_dentro = nome in ("sistema", "ponto", "nr1", "integracao", "fila", "financeiro", "estoque")
sol_o = DADOS.objects.new("sol", sol)
sol_o.rotation_euler = Vector((-0.8, 0.75, -0.9) if de_dentro else (0.75, 0.8, -1)).to_track_quat("-Z", "Y").to_euler()
CENA.collection.objects.link(sol_o)

# A capa do domo vira só contorno no desenho; sem ela, a lente aparece
for o in CENA.objects:
    if o.type == "MESH" and o.data.materials and o.data.materials[0].name == "domo":
        o.hide_render = True

olho = CENA.camera
olho.data.dof.use_dof = False
bpy.context.view_layer.update()
lugar, lado, alvo = olho.location.copy(), olho.matrix_world.to_3x3() @ Vector((1, 0, 0)), Vector(olho["para"])


def enquadrar(t):
    olho.location = lugar + lado * PASSEIO[nome] * (t - 0.5)
    olho.rotation_euler = (alvo - olho.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.view_layer.update()


r, camada = CENA.render, bpy.context.view_layer
r.engine, r.use_persistent_data, r.film_transparent = "CYCLES", True, True
r.resolution_x, r.resolution_y = largura, altura
CENA.cycles.samples, CENA.cycles.max_bounces = 10, 0
CENA.cycles.use_denoising = CENA.cycles.use_adaptive_sampling = False
for passe in ("z", "normal", "diffuse_color", "diffuse_direct", "emit", "glossy_color"):
    setattr(camada, f"use_pass_{passe}", True)
r.image_settings.media_type = "MULTI_LAYER_IMAGE"
r.image_settings.file_format, r.image_settings.color_depth = "OPEN_EXR_MULTILAYER", "16"

pontos = []
for t in map(float, sys.argv[5].split(",")):
    instante(t)
    enquadrar(t)
    pontos.append({k: [round(x, 4), round(1 - y, 4)] for k, p in marcas.items() for x, y, _ in [world_to_camera_view(CENA, olho, Vector(p))]})
    r.filepath = f"{pasta}/{nome}-{t:.4f}.exr"
    if not os.path.exists(r.filepath):
        bpy.ops.render.render(write_still=True)
json.dump(pontos, open(f"{pasta}/{nome}.json", "w"))
