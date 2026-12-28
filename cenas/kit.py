"""Peças das cenas: materiais, pessoas e equipamentos. Uma unidade é um metro; a fachada olha para -y."""

import math
import os

import bpy
from mathutils import Matrix, Quaternion, Vector

ACERVO = os.environ["ACERVO"]  # pasta com tex/ (Poly Haven, CC0) e av/ (Microsoft Rocketbox, MIT)
bpy.ops.wm.read_factory_settings(use_empty=True)
CENA, DADOS = bpy.context.scene, bpy.data
CENA.world = DADOS.worlds.new("ceu")


def suave(t, de=0.0, ate=1.0):
    """0 antes de `de`, 1 depois de `ate`, sem tranco no meio."""
    x = min(1, max(0, (t - de) / (ate - de)))
    return x * x * (3 - 2 * x)


# ---------------------------------------------------------------- materiais


def mat(nome, cor, rug=0.5, metal=0.0, luz=0.0, **mais):
    m = DADOS.materials.new(nome)
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*cor, 1)
    b.inputs["Roughness"].default_value = rug
    b.inputs["Metallic"].default_value = metal
    if luz:
        b.inputs["Emission Color"].default_value = (*cor, 1)
        b.inputs["Emission Strength"].default_value = luz
    for entrada, valor in mais.items():
        b.inputs[entrada.replace("_", " ")].default_value = valor
    return m


def acender(m, cor, luz):
    """Troca a cor e a força de um led ou de uma tela."""
    b = m.node_tree.nodes["Principled BSDF"]
    for entrada in ("Base Color", "Emission Color"):
        b.inputs[entrada].default_value = (*cor, 1)
    b.inputs["Emission Strength"].default_value = luz


def textura(nome, metros, tinta=None, relevo=1.0):
    """Material fotografado, repetido a cada `metros` e projetado pelos três lados."""
    m = DADOS.materials.new(nome)
    nos, ligar = m.node_tree.nodes, m.node_tree.links.new
    b = nos["Principled BSDF"]
    onde, escala = nos.new("ShaderNodeNewGeometry"), nos.new("ShaderNodeMapping")
    escala.inputs["Scale"].default_value = (1 / metros,) * 3
    ligar(onde.outputs["Position"], escala.inputs["Vector"])

    def imagem(sufixo, espaco):
        i = nos.new("ShaderNodeTexImage")
        i.image = DADOS.images.load(f"{ACERVO}/tex/{nome}_{sufixo}.jpg", check_existing=True)
        i.image.colorspace_settings.name = espaco
        i.projection, i.projection_blend = "BOX", 0.1
        ligar(escala.outputs[0], i.inputs[0])
        return i.outputs[0]

    cor = imagem("c", "sRGB")
    if tinta:
        mistura = nos.new("ShaderNodeMix")
        mistura.data_type, mistura.blend_type = "RGBA", "MULTIPLY"
        mistura.inputs[0].default_value = 1
        ligar(cor, mistura.inputs[6])
        mistura.inputs[7].default_value = (*tinta, 1)
        ligar(mistura.outputs[2], b.inputs["Base Color"])
    else:
        ligar(cor, b.inputs["Base Color"])
    ligar(imagem("r", "Non-Color"), b.inputs["Roughness"])
    cinza, alto = nos.new("ShaderNodeRGBToBW"), nos.new("ShaderNodeBump")
    ligar(cor, cinza.inputs[0])
    alto.inputs["Strength"].default_value = 0.35 * relevo
    alto.inputs["Distance"].default_value = 0.01
    ligar(cinza.outputs[0], alto.inputs["Height"])
    ligar(alto.outputs[0], b.inputs["Normal"])
    return m


VERDE, VERMELHO, BRANCO = (0.02, 1, 0.28), (1, 0.03, 0.02), (1, 1, 1)
preto = mat("preto", (0.012, 0.013, 0.015), 0.32)
vidro_escuro = mat("vidro escuro", (0.005, 0.006, 0.008), 0.06, Coat_Weight=1)
vidro = mat("vidro", (0.92, 0.97, 0.96), 0.02, Transmission_Weight=1, IOR=1.45)
aco = mat("aço", (0.55, 0.57, 0.58), 0.28, 1)
grafite = mat("RAL 7024", (0.055, 0.068, 0.08), 0.42)
cinza = mat("tampa", (0.42, 0.44, 0.45), 0.38)
branco = mat("branco", (0.82, 0.83, 0.83), 0.35)
borracha = mat("borracha", (0.85, 0.25, 0.02), 0.5)
cobre = mat("cobre", (0.75, 0.27, 0.08), 0.35, 0.6)
amarelo = mat("amarelo", (0.8, 0.5, 0.02), 0.5)

# ---------------------------------------------------------------- formas


def _guardar(o, m, quina, passos):
    if quina:
        b = o.modifiers.new("quina", "BEVEL")
        b.width, b.segments = quina, passos
        for face in o.data.polygons:
            face.use_smooth = True
    o.data.materials.append(m)
    return o


def caixa(m, tamanho, onde, quina=0.004, giro=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=onde)
    o = bpy.context.object
    o.data.transform(Matrix.Diagonal((*tamanho, 1)))
    if giro:
        o.rotation_euler = giro
    return _guardar(o, m, quina, 4)


def cilindro(m, raio, altura, onde, giro=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=raio, depth=altura, location=onde, rotation=giro, vertices=48)
    return _guardar(bpy.context.object, m, min(raio, altura) * 0.12, 3)


def esfera(m, raio, onde):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=raio, location=onde, segments=64, ring_count=32)
    return _guardar(bpy.context.object, m, 0.0001, 1)


def _solto(nome, dado, onde=(0, 0, 0)):
    o = DADOS.objects.new(nome, dado)
    CENA.collection.objects.link(o)
    o.location = onde
    return o


def grupo(onde, *pecas):
    g = _solto("grupo", None, onde)
    for p in pecas:
        p.parent = g
    return g


def texto(frase, onde, tamanho, m, giro=(math.pi / 2, 0, 0)):
    c = DADOS.curves.new("texto", "FONT")
    c.body, c.size, c.align_x, c.align_y = frase, tamanho, "CENTER", "CENTER"
    c.materials.append(m)
    o = _solto("texto", c, onde)
    o.rotation_euler = giro
    return o


def fio(m, raio, pontos, reto=True):
    """Um cabo pelos pontos. `bevel_factor_end` diz até onde ele já foi passado."""
    c = DADOS.curves.new("fio", "CURVE")
    c.dimensions, c.bevel_depth, c.use_fill_caps = "3D", raio, True
    c.bevel_factor_mapping_end = "SPLINE"
    c.materials.append(m)
    if reto:
        s = c.splines.new("POLY")
        s.points.add(len(pontos) - 1)
        for alvo, p in zip(s.points, pontos):
            alvo.co = (*p, 1)
    else:
        s = c.splines.new("BEZIER")
        s.resolution_u = 24
        s.bezier_points.add(len(pontos) - 1)
        for alvo, p in zip(s.bezier_points, pontos):
            alvo.co, alvo.handle_left_type, alvo.handle_right_type = p, "AUTO", "AUTO"
    return _solto("fio", c)


# ---------------------------------------------------------------- luz e câmera


def ceu(nome, giro, forca):
    nos, ligar = CENA.world.node_tree.nodes, CENA.world.node_tree.links.new
    imagem, onde, mapa = nos.new("ShaderNodeTexEnvironment"), nos.new("ShaderNodeTexCoord"), nos.new("ShaderNodeMapping")
    imagem.image = DADOS.images.load(f"{ACERVO}/tex/{nome}.hdr")
    mapa.inputs["Rotation"].default_value = (0, 0, math.radians(giro))
    ligar(onde.outputs["Generated"], mapa.inputs[0])
    ligar(mapa.outputs[0], imagem.inputs[0])
    ligar(imagem.outputs[0], nos["Background"].inputs[0])
    nos["Background"].inputs[1].default_value = forca


def _mirar(o, de, para):
    o.location = de
    o.rotation_euler = (Vector(para) - Vector(de)).to_track_quat("-Z", "Y").to_euler()


def camera(de, para, lente, foco=None, abertura=2.8, desvio=(0, 0)):
    c = DADOS.cameras.new("câmera")
    c.lens, c.shift_x, c.shift_y = lente, *desvio
    o = _solto("câmera", c)
    _mirar(o, de, para)
    o["para"] = para
    if foco:
        c.dof.use_dof = True
        c.dof.focus_distance = (Vector(foco) - Vector(de)).length
        c.dof.aperture_fstop = abertura
    CENA.camera = o


def luz(de, para, tamanho, forca, cor=(1, 1, 1)):
    l = DADOS.lights.new("luz", "AREA")
    l.size, l.energy, l.color = tamanho, forca, cor
    o = _solto("luz", l)
    _mirar(o, de, para)
    o.visible_camera = False


# ---------------------------------------------------------------- pessoas


class Pessoa:
    """Um avatar do Rocketbox. Direções no corpo: x à esquerda da pessoa, y à frente, z para cima."""

    def __init__(self, nome, onde, giro):
        antes = set(DADOS.objects)
        bpy.ops.import_scene.gltf(filepath=f"{ACERVO}/av/{nome}-e.glb")
        novos = set(DADOS.objects) - antes
        sobras = [o for o in novos if o.name.startswith("Icosphere")]
        novos -= set(sobras)
        for o in sobras:
            DADOS.objects.remove(o)
        self.ossos = next(o for o in novos if o.type == "ARMATURE")
        self.raiz, self.giro = _solto(nome, None, onde), giro
        self.raiz.rotation_euler = (0, 0, giro)
        for o in novos:
            if o.parent is None:
                o.parent = self.raiz
            if o.type != "MESH":
                continue
            for face in o.data.polygons:
                face.use_smooth = True
            for m in o.data.materials:
                b = m.node_tree.nodes["Principled BSDF"]
                # Pele, pano e cabelo sem brilho de plástico
                b.inputs["Specular IOR Level"].default_value = 0.2
                if not b.inputs["Roughness"].is_linked:
                    b.inputs["Roughness"].default_value = 0.68
        self.inicio = {}
        for o in self.ossos.pose.bones:
            o.rotation_mode = "QUATERNION"
            self.inicio[o.name] = o.matrix_basis.copy()
        self.altura = self.raiz.location.z
        bpy.context.view_layer.update()

    def soltar(self):
        """Volta à pose de origem, para cada quadro começar do mesmo lugar."""
        for o in self.ossos.pose.bones:
            o.matrix_basis = self.inicio[o.name]
        self.raiz.location.z = self.altura
        bpy.context.view_layer.update()

    def osso(self, nome):
        return self.ossos.matrix_world @ self.ossos.pose.bones[f"Bip01 {nome}"].head

    def _direcao(self, d):
        return (Matrix.Rotation(self.giro, 3, "Z") @ Vector((d[0], -d[1], d[2]))).normalized()

    def _girar(self, nome, q):
        o, mundo = self.ossos.pose.bones[f"Bip01 {nome}"], self.ossos.matrix_world
        eixo = mundo @ o.head
        o.matrix = mundo.inverted() @ Matrix.Translation(eixo) @ q.to_matrix().to_4x4() @ Matrix.Translation(-eixo) @ mundo @ o.matrix
        bpy.context.view_layer.update()

    def _apontar(self, nome, filho, d):
        self._girar(nome, (self.osso(filho) - self.osso(nome)).normalized().rotation_difference(d.normalized()))

    def mira(self, nome, filho, d):
        self._apontar(nome, filho, self._direcao(d))

    def vira(self, nome, eixo, graus):
        self._girar(nome, Quaternion(self._direcao(eixo), math.radians(graus)))

    def fecha(self, lado, graus):
        for dedo in "1234":
            for junta in ("", "1", "2"):
                o = self.ossos.pose.bones[f"Bip01 {lado} Finger{dedo}{junta}"]
                o.rotation_quaternion = o.rotation_quaternion @ Quaternion((0, 0, 1), math.radians(graus))
        bpy.context.view_layer.update()

    def desce(self, lado, frente=0.12):
        """Braço solto ao lado do corpo."""
        k = 1 if lado == "L" else -1
        self.mira(f"{lado} UpperArm", f"{lado} Forearm", (k * 0.13, 0.02 - frente * 0.2, -1))
        self.mira(f"{lado} Forearm", f"{lado} Hand", (k * 0.06, frente + 0.12, -1))
        self.fecha(lado, 18)

    def leva(self, lado, alvo, cotovelo):
        """Leva o punho até o alvo, com o cotovelo apontando para onde se pediu."""
        braco, antebraco, mao = (f"{lado} {p}" for p in ("UpperArm", "Forearm", "Hand"))
        ombro = self.osso(braco)
        a, b = (self.osso(antebraco) - ombro).length, (self.osso(mao) - self.osso(antebraco)).length
        reta = Vector(alvo) - ombro
        d = min(reta.length, (a + b) * 0.995)
        u = reta.normalized()
        c = max(-1, min(1, (a * a + d * d - b * b) / (2 * a * d)))
        w = self._direcao(cotovelo)
        w = (w - u * w.dot(u)).normalized()
        self._apontar(braco, antebraco, u * (a * c) + w * (a * math.sqrt(1 - c * c)))
        self._apontar(antebraco, mao, ombro + u * d - self.osso(antebraco))

    def ajoelha(self):
        """Um joelho no chão, tronco sobre o trabalho."""
        self.vira("Pelvis", (1, 0, 0), 24)
        for osso, filho, d in (
            ("L Thigh", "L Calf", (0.16, 1, -0.12)), ("L Calf", "L Foot", (0.05, -0.12, -1)), ("L Foot", "L Toe0", (0.08, 1, -0.35)),
            ("R Thigh", "R Calf", (-0.12, 0.15, -1)), ("R Calf", "R Foot", (0, -1, -0.03)), ("R Foot", "R Toe0", (0, -0.35, -1)),
        ):  # fmt: skip
            self.mira(osso, filho, d)
        self.raiz.location.z += 0.07 - self.osso("R Calf").z
        bpy.context.view_layer.update()
        for osso, graus in (("Spine1", 20), ("Spine2", 18), ("Head", 2)):
            self.vira(osso, (1, 0, 0), graus)


class Cracha:
    """O cartão na mão direita: segue os dedos e encosta reto no leitor."""

    def __init__(self, pessoa, quanto=0.055):
        self.pessoa, self.quanto = pessoa, quanto
        self.o = caixa(mat("crachá", (1, 0.62, 0.03), 0.4), (0.0856, 0.0016, 0.054), (0, 0, 0), 0.003)
        caixa(mat("faixa", (0.02, 0.03, 0.04), 0.4), (0.0858, 0.0019, 0.014), (0, 0, -0.015), 0).parent = self.o

    def segue(self, encosto):
        mao, dedo = self.pessoa.osso("R Hand"), self.pessoa.osso("R Finger2")
        u = (dedo - mao).normalized()
        self.o.location = dedo + u * self.quanto + Vector((0, 0, 0.006))
        solto = u.to_track_quat("X", "Z")
        reto = Quaternion((1, 0, 0), math.radians(-10))
        self.o.rotation_mode = "QUATERNION"
        self.o.rotation_quaternion = solto.slerp(reto, encosto)


# ---------------------------------------------------------------- equipamentos


class Leitor:
    """Leitor facial de parede. `estado` vai de aguardando a liberado."""

    def __init__(self, x, y, z, espera, certo, k=1.0):
        self.tela = mat("tela", (0.02, 0.03, 0.04), 0.3, luz=1)
        self.led = mat("led do leitor", BRANCO, 0.4, luz=1)
        tinta = mat("letra", BRANCO, 0.4, luz=3)
        risco = (((0.022, 0.001, 0.006), (-0.017, 0.003), 45), ((0.046, 0.001, 0.006), (0.008, 0.011), -52))
        pecas = [
            caixa(preto, (0.13, 0.03, 0.27), (0, -0.015, 0), 0.014),
            caixa(vidro_escuro, (0.118, 0.004, 0.258), (0, -0.031, 0), 0.0015),
            caixa(self.tela, (0.104, 0.001, 0.17), (0, -0.0338, -0.012), 0),
            cilindro(preto, 0.007, 0.004, (-0.02, -0.034, 0.112), (math.pi / 2, 0, 0)),
            cilindro(vidro_escuro, 0.005, 0.006, (0.02, -0.034, 0.112), (math.pi / 2, 0, 0)),
            caixa(self.led, (0.05, 0.002, 0.003), (0, -0.034, -0.112), 0),
        ]
        self.certo = [caixa(tinta, d, (px, -0.0348, pz), 0, (0, math.radians(a), 0)) for d, (px, pz), a in risco]
        self.certo.append(texto(certo, (0, -0.0348, -0.052), 0.0118, tinta))
        self.espera = [texto(espera, (0, -0.0348, -0.012), 0.0098, tinta)]
        self.o = grupo((x, y, z), *pecas, *self.certo, *self.espera)
        self.o.scale = (k,) * 3

    def estado(self, liberado):
        acender(self.tela, (0.012, 0.35, 0.14) if liberado else (0.02, 0.045, 0.06), 1.6 if liberado else 1)
        acender(self.led, VERDE if liberado else BRANCO, 9 if liberado else 1.2)
        for o in self.certo:
            o.hide_render = not liberado
        for o in self.espera:
            o.hide_render = liberado


class Gt4:
    """Cancela GT4 da CAME: gabinete RAL 7024, tampa clara, anel de led e haste com borracha."""

    def __init__(self, x, y, z):
        self.led = mat("led da cancela", VERMELHO, 0.4, luz=9)
        caixa(grafite, (0.38, 0.30, 0.92), (x, y, z + 0.46), 0.03)
        caixa(self.led, (0.372, 0.292, 0.022), (x, y, z + 0.931), 0.006)
        caixa(cinza, (0.38, 0.30, 0.10), (x, y, z + 0.992), 0.03)
        caixa(preto, (0.44, 0.36, 0.03), (x, y, z + 0.015), 0.006)
        self.haste = grupo(
            (x, y - 0.2, z + 0.82),
            caixa(preto, (0.36, 0.09, 0.17), (-0.03, 0, 0), 0.05),
            caixa(branco, (3.9, 0.05, 0.09), (-2.1, 0, 0), 0.022),
            caixa(borracha, (3.8, 0.03, 0.03), (-2.1, 0, -0.055), 0.01),
            *(caixa(self.led, (0.022, 0.004, 0.008), (-0.3 - i * 0.062, -0.0265, 0.012), 0) for i in range(60)),
            texto("CAME", (-0.02, -0.047, 0), 0.055, cinza),
        )

    def abre(self, quanto):
        self.haste.rotation_euler = (0, math.radians(80 * quanto), 0)
        acender(self.led, VERDE if quanto > 0.02 else VERMELHO, 9)


class Fotocelula:
    def __init__(self, x, y, z, lado):
        self.led = mat("led da fotocélula", VERMELHO, 0.4, luz=9)
        caixa(preto, (0.09, 0.09, 0.62), (x, y, z + 0.31), 0.012)
        cilindro(vidro_escuro, 0.022, 0.012, (x + lado * 0.046, y, 0.5), (0, math.pi / 2, 0))
        # O led também aparece na frente, onde quem alinha o par consegue ver
        caixa(self.led, (0.014, 0.003, 0.014), (x, y - 0.046, z + 0.5), 0)

    def alinha(self, certo):
        acender(self.led, VERDE if certo else VERMELHO, 9)


class Domo:
    """Câmera de segurança embaixo da laje, com a lente que procura a porta."""

    def __init__(self, x, y, z):
        cilindro(branco, 0.085, 0.05, (x, y, z - 0.025))
        cilindro(branco, 0.075, 0.03, (x, y, z - 0.06))
        self.olho = grupo((x, y, z - 0.075), esfera(preto, 0.045, (0, 0, 0)), cilindro(vidro_escuro, 0.024, 0.03, (0, -0.036, 0), (math.pi / 2, 0, 0)), cilindro(aco, 0.028, 0.008, (0, -0.034, 0), (math.pi / 2, 0, 0)))
        self.led = mat("led da câmera", VERMELHO, 0.4, luz=12)
        self.led_o = caixa(self.led, (0.008, 0.008, 0.004), (0.02, -0.032, -0.022), 0)
        self.led_o.parent = self.olho
        capa = esfera(mat("domo", (0.75, 0.78, 0.8), 0.02, Transmission_Weight=1, IOR=1.05), 0.07, (x, y, z - 0.075))
        capa.visible_shadow = False

    def procura(self, giro, inclina):
        self.olho.rotation_euler = (math.radians(inclina), 0, math.radians(giro))


# As cores das telas: acesas, para o desenho não passar sombra por cima delas
FUNDO_TELA = mat("tela acesa", (0.9, 0.94, 0.95), 0.4, luz=1.4)
FUNDO_ESCURO = mat("tela escura", (0.014, 0.03, 0.05), 0.4, luz=1)
TELA_VERDE = mat("tela verde", (0.012, 0.35, 0.14), 0.4, luz=1.6)
TELA_AMARELA = mat("tela amarela", (0.95, 0.5, 0.02), 0.4, luz=1.3)
TELA_LARANJA = mat("tela laranja", (0.85, 0.12, 0.03), 0.4, luz=1.2)
TELA_AZUL = mat("tela azul", (0.02, 0.09, 0.36), 0.4, luz=1)
TELA_CLARA = mat("tela clara", (0.62, 0.72, 0.76), 0.4, luz=1)
TELA_BRANCA = mat("letra branca", BRANCO, 0.4, luz=3)


class Monitor:
    """Uma tela que se preenche com o tempo. Dentro dela, x e z partem do meio, em metros."""

    def __init__(self, onde, largura, altura, giro=0, fundo=FUNDO_TELA, pe=0.0):
        self.largura, self.altura, self.camada, self.entradas = largura, altura, 0, []
        pecas = [caixa(preto, (largura + 0.04, 0.035, altura + 0.04), (0, 0, 0), 0.01), caixa(fundo, (largura, 0.002, altura), (0, -0.0185, 0), 0)]
        if pe:
            base = -altura / 2 - pe
            pecas += [caixa(grafite, (0.08, 0.035, pe + 0.1), (0, 0.035, base + pe / 2 + 0.03), 0.004), caixa(grafite, (0.32, 0.2, 0.014), (0, 0.02, base + 0.007), 0.005)]
        self.o = grupo(onde, *pecas)
        self.o.rotation_euler = (0, 0, giro)

    def _por(self, o, quando, cresce=None):
        o.parent = self.o
        if quando is not None:
            self.entradas.append((quando, o, cresce))
        return o

    def _frente(self):
        self.camada += 1
        return -0.0196 - self.camada * 0.00025

    def bloco(self, m, x, z, largura, altura, quando=None, cresce=None):
        """Um retângulo. Com `cresce`, ele parte da borda esquerda ("x") ou de baixo ("z")."""
        canto = {None: (0, 0), "x": (-largura / 2, 0), "z": (0, -altura / 2)}[cresce]
        o = caixa(m, (largura, 0.0002, altura), (0, 0, 0), 0)
        o.data.transform(Matrix.Translation((-canto[0], 0, -canto[1])))
        o.location = (x + canto[0], self._frente(), z + canto[1])
        return self._por(o, quando, cresce)

    def letra(self, frase, x, z, tamanho, m=TELA_AZUL, quando=None):
        o = texto(frase, (x, self._frente(), z), tamanho, m)
        o.data.align_x, o.data.offset = "LEFT", tamanho * 0.02
        return self._por(o, quando)

    def visto(self, x, z, lado, quando=None, m=TELA_VERDE):
        self.bloco(m, x, z, lado, lado, quando)
        k = lado / 0.075
        for largura, (dx, dz), graus in ((0.02, (-0.013, -0.004), 45), (0.042, (0.008, 0.003), -52)):
            o = caixa(TELA_BRANCA, (largura * k, 0.0002, 0.0065 * k), (x + dx * k, self._frente(), z + dz * k), 0, (0, math.radians(graus), 0))
            self._por(o, quando)

    def mostra(self, t):
        for quando, o, cresce in self.entradas:
            k = suave(t, quando, quando + 0.12)
            o.hide_render = k <= 0
            if cresce and k > 0:
                o.scale["xyz".index(cresce)] = k
