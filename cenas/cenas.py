"""As cenas da página. Cada uma monta o lugar e devolve a função que põe tudo no instante t, de 0 a 1."""

import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

FILA = math.pi  # de frente para a parede

# ---------------------------------------------------------------- lugares

GT4 = (-5.07, -1.6, 0.14)
LACO = [(-5.4, -0.65), (-6.35, -0.65), (-6.55, -0.85), (-8.15, -0.85), (-8.35, -0.65), (-8.35, 0.35), (-8.15, 0.55), (-6.55, 0.55), (-6.35, 0.35), (-6.35, -0.65)]
LEITOR = (0.52, 0, 1.42)


class Portaria:
    """A guarita, a calçada e a passagem de veículos. É o mesmo lugar em todas as cenas de fora."""

    def __init__(self, giro_do_sol=110):
        ceu("kloofendal_48d_partly_cloudy_puresky", giro_do_sol, 1)
        reboco = textura("plastered_wall_02", 2.4, (1.2, 1.21, 1.22), 0.5)
        calcada = textura("concrete_floor_worn_001", 2)
        caixa(textura("asphalt_02", 2.6, (0.62, 0.64, 0.68)), (90, 90, 0.1), (0, 0, -0.05), 0)
        caixa(calcada, (18, 34, 0.14), (3.6, 11.5, 0.07), 0.012)
        caixa(amarelo, (0.12, 34, 0.145), (-5.4, 11.5, 0.0725), 0.012)
        caixa(amarelo, (18.1, 0.12, 0.145), (3.6, -5.5, 0.0725), 0.012)
        # Guarita: porta de vidro, paredes e laje
        for largura, x in ((3.1, -2.87), (4.3, 2.27)):
            caixa(reboco, (largura, 0.25, 3.3), (x, 0.125, 1.75), 0.004)
        caixa(reboco, (1.5, 0.25, 0.85), (-0.6, 0.125, 2.975), 0.004)
        for x in (-4.3, 4.3):
            caixa(reboco, (0.25, 4.75, 3.3), (x, 2.625, 1.75), 0.004)
        caixa(grafite, (9.6, 6.1, 0.16), (0, 2.25, 3.48), 0.01)
        caixa(amarelo, (9.62, 0.03, 0.035), (0, -0.81, 3.42), 0)
        for tamanho, onde in (((0.06, 0.12, 2.42), (-1.32, 0.08, 1.35)), ((0.06, 0.12, 2.42), (0.12, 0.08, 1.35)), ((1.5, 0.12, 0.06), (-0.6, 0.08, 2.54))):
            caixa(preto, tamanho, onde)
        self.porta = grupo(
            (-1.28, 0.08, 0.13),
            *(
                caixa(m, d, p)
                for m, d, p in (
                    (preto, (0.07, 0.045, 2.36), (0.04, 0, 1.2)), (preto, (0.07, 0.045, 2.36), (1.32, 0, 1.2)),
                    (preto, (1.35, 0.045, 0.07), (0.68, 0, 0.055)), (preto, (1.35, 0.045, 0.07), (0.68, 0, 2.35)),
                    (vidro, (1.22, 0.012, 2.25), (0.68, 0, 1.2)), (aco, (0.028, 0.028, 0.9), (1.24, -0.07, 1.1)),
                )
            ),
        )  # fmt: skip
        # Lá dentro
        claro = mat("parede de dentro", (0.72, 0.72, 0.70), 0.6)
        caixa(claro, (8.4, 0.1, 3.3), (0, 5, 1.75), 0)
        caixa(mat("balcão", (0.17, 0.10, 0.06), 0.4), (1.8, 0.6, 1.05), (-1, 4, 0.66), 0.01)
        for i in range(3):
            caixa(mat("luminária", (1, 0.93, 0.82), 0.4, luz=14), (1.4, 0.12, 0.03), (-0.6, 1.4 + i * 1.3, 3.36), 0)
        luz((-0.6, 2.4, 3.3), (-0.6, 2.4, 0), 2.6, 120, (1, 0.95, 0.88))
        self.leitor = Leitor(LEITOR[0], LEITOR[1], LEITOR[2] + 0.14, "Olhe para a câmera", "Acesso liberado")
        cilindro(aco, 0.012, 1.68, (LEITOR[0], -0.012, 2.55))
        self.domo = Domo(1.9, -0.55, 3.4)
        self.cancela = Gt4(*GT4)
        cilindro(aco, 0.03, 0.78, (-9.35, -1.8, 0.39))
        caixa(preto, (0.09, 0.12, 0.04), (-9.35, -1.8, 0.79), 0.008)
        # O corte no asfalto e o fio que vai dentro dele
        corte = fio(mat("corte", (0.008, 0.008, 0.009), 0.7), 0.022, [(x, y, 0) for x, y in LACO])
        corte.scale = (1, 1, 0.25)
        self.fio = fio(cobre, 0.0085, [(x, y, 0.004) for x, y in reversed(LACO)])
        self.fotocelulas = [Fotocelula(-5.2, -1.12, 0.14, -1), Fotocelula(-9.35, -1.12, 0, 1)]
        # Muro do terreno e o galpão ao fundo
        caixa(reboco, (14, 0.2, 2.3), (-16.6, 9, 1.15), 0.01)
        caixa(reboco, (9, 0.2, 2.3), (8.8, 5, 1.29), 0.01)
        telha = mat("telha", (0.46, 0.49, 0.5), 0.5, 0.3)
        caixa(telha, (46, 14, 5.6), (-8, 33, 2.8), 0)
        for i in range(150):
            caixa(telha, (0.12, 0.06, 5.6), (-30.8 + i * 0.305, 25.97, 2.8), 0)
        self.parado()

    def parado(self):
        """Tudo pronto e em repouso; cada cena muda só o que conta."""
        self.leitor.estado(False)
        self.cancela.abre(0)
        self.domo.procura(20, 35)
        for f in self.fotocelulas:
            f.alinha(True)


def quem_chega(x, y, nome, frente=FILA):
    return Pessoa(nome, (x, y, 0.14), frente)


def passar(p, cracha, t, alvo, cotovelo):
    """O olhar vai primeiro, o tronco acompanha e o braço chega por último com o crachá."""
    k = suave(t, 0.08, 0.62)
    p.soltar()
    p.vira("Spine1", (0, 0, 1), 6 * suave(t, 0.04, 0.5))
    p.vira("Spine2", (1, 0, 0), 4 * suave(t, 0.1, 0.62))
    p.vira("Head", (1, 0, 0), 2 + 9 * suave(t, 0, 0.32) - 3 * suave(t, 0.7, 1))
    p.desce("L", 0.1)
    p.desce("R", 0.1)
    solto = p.osso("R Hand")
    # Passa pela frente do corpo, e não em linha reta por dentro dele
    meio = Vector(alvo).lerp(solto, 0.5) + p._direcao((-0.06, 0.16, -0.04)) * 0.17
    ponto = solto.lerp(meio, k).lerp(meio.lerp(Vector(alvo), k), k)
    if k > 0:
        p.leva("R", ponto, cotovelo)
    p.fecha("R", 14)
    cracha.segue(k)


def pessoa_no_leitor(lugar, nome="business-female-04"):
    p = quem_chega(0.42, -0.72, nome)
    cracha = Cracha(p)

    def mover(t):
        passar(p, cracha, t, (0.555, -0.2, 1.46), (-0.6, -0.2, -1))
        lugar.leitor.estado(t >= 0.66)

    return mover


# ---------------------------------------------------------------- cenas


def geral():
    lugar = Portaria()
    camera((-10.2, -10.6, 1.75), (-3.4, -0.6, 1.75), 28.5, desvio=(-0.11, 0.15))
    mover = pessoa_no_leitor(lugar)
    mover(1)
    espera = quem_chega(1.75, -1.05, "male-adult-13", FILA + 0.6)
    espera.desce("L")
    espera.desce("R")
    tecnico = quem_chega(-4.2, -1.35, "construction-male-07", -math.pi / 2 - 0.25)
    tecnico.desce("L")
    tecnico.desce("R", 0.16)
    marcas = {"acesso": (0.52, -0.03, 1.72), "camera": (1.9, -0.55, 3.3), "cancela": (-5.07, -1.6, 1.24), "sensores": (-9.35, -1.12, 0.62)}
    return lambda t: lugar.cancela.abre(suave(t, 0.05, 0.95)), marcas


def acesso():
    lugar = Portaria()
    mover = pessoa_no_leitor(lugar)
    espera = quem_chega(1.5, -1.05, "male-adult-13", FILA + 0.5)
    camera((-1.55, -2.85, 1.72), (0.3, -0.45, 1.4), 34, (0.42, -0.5, 1.6), 2.4, desvio=(-0.09, 0))

    def instante(t):
        mover(t)
        lugar.porta.rotation_euler = (0, 0, math.radians(34 * suave(t, 0.7, 1)))
        espera.soltar()
        espera.desce("L")
        espera.desce("R", 0.16)

    return instante, {"acesso": (0.52, -0.03, 1.72)}


def camera_do_teto():
    """A câmera embaixo da laje, com a entrada que ela vigia lá no fundo."""
    lugar = Portaria()
    pessoa_no_leitor(lugar)(1)
    camera((2.5, -1.14, 3.04), (0.9, -0.5, 3.33), 27, (1.9, -0.6, 3.32), 2.8, desvio=(-0.02, 0))
    luz((0.6, -2.6, 1.6), (1.9, -0.55, 3.35), 1.2, 35)
    return lambda t: lugar.domo.procura(-75 + 112 * suave(t, 0.05, 0.95), 24 + 14 * suave(t, 0.4, 1)), {"camera": (1.9, -0.6, 3.3)}


def pela_camera():
    """O que a câmera do teto enxerga."""
    lugar = Portaria()
    pessoa_no_leitor(lugar)(1)
    lugar.porta.rotation_euler = (0, 0, math.radians(34))
    espera = quem_chega(1.5, -1.05, "male-adult-13", FILA + 0.5)
    espera.desce("L")
    espera.desce("R", 0.16)
    camera((2.6, -1.35, 3.25), (-0.4, -1.0, 0.7), 17)
    return lambda t: None, {}


def cancela():
    lugar = Portaria()
    tecnico = quem_chega(-4.35, -0.35, "construction-male-07", -math.pi / 2 + 0.2)
    camera((-10.6, -5.2, 1.6), (-6.35, -1.3, 1.25), 34, (-5.3, -1.6, 1), 5.6, desvio=(-0.1, 0))

    def instante(t):
        k = suave(t, 0.08, 0.92)
        lugar.cancela.abre(k)
        tecnico.soltar()
        tecnico.desce("L")
        tecnico.desce("R", 0.16)
        tecnico.vira("Head", (1, 0, 0), 12 - 24 * k)

    return instante, {"cancela": (-5.07, -1.6, 1.24)}


def sensores():
    lugar = Portaria()
    lugar.cancela.abre(1)
    tecnico = Pessoa("construction-male-03", (-5.95, -0.05, 0), -math.pi / 2 - 0.35)
    camera((-10.1, -4.1, 1.6), (-6.2, -0.85, 0.62), 36, (-6.1, -0.4, 0.6), 4, desvio=(-0.135, 0))

    def instante(t):
        k = suave(t, 0, 0.85)
        tecnico.soltar()
        tecnico.ajoelha()
        tecnico.leva("R", (-6.62 + 0.08 * k, -0.48 - 0.1 * k, 0.2), (-0.6, -0.3, -0.2))
        tecnico.leva("L", (-6.6 + 0.05 * k, -0.28 - 0.05 * k, 0.28), (0.6, -0.3, -0.2))
        tecnico.fecha("R", 25)
        tecnico.fecha("L", 25)
        lugar.fio.data.bevel_factor_end = 0.02 + 0.98 * k
        for f in lugar.fotocelulas:
            f.alinha(t > 0.9)

    return instante, {"sensores": (-7.3, -0.85, 0)}


def dentro():
    """Área interna: parede clara, piso de cimento e o galpão ao fundo."""
    ceu("empty_warehouse_01", 90, 0.9)
    caixa(textura("concrete_floor_worn_001", 2.2), (24, 24, 0.1), (0, -8, -0.05), 0)
    caixa(textura("plastered_wall_02", 2.2, (1.2, 1.21, 1.22), 0.5), (9, 0.25, 3.4), (-2.6, 0.125, 1.7), 0.004)
    caixa(grafite, (9, 0.02, 0.12), (-2.6, -0.01, 0.06), 0.003)
    luz((2.2, -3.4, 3.2), (0, -0.5, 1.2), 2.4, 130, (1, 0.96, 0.9))


def ponto():
    dentro()
    relogio = Leitor(0.12, 0, 1.4, "Aproxime o crachá", "Ponto registrado", 1.25)
    cilindro(aco, 0.012, 1.8, (0.12, -0.012, 2.47))
    primeira = Pessoa("business-female-02", (0, -0.74, 0), FILA)
    cracha = Cracha(primeira)
    fila = [Pessoa("business-male-06", (-0.95, -0.8, 0), math.pi / 2 + 0.12), Pessoa("female-adult-07", (-1.75, -0.92, 0), math.pi / 2 + 0.2), Pessoa("male-adult-13", (-2.6, -0.8, 0), math.pi / 2)]
    for p in fila:
        p.desce("L")
        p.desce("R", 0.16)
    camera((1.75, -1.75, 1.58), (-0.2, -0.42, 1.3), 38, (0.05, -0.45, 1.45), 2.2, desvio=(-0.11, 0))

    def instante(t):
        passar(primeira, cracha, t, (0.155, -0.22, 1.29), (-0.6, -0.2, -1))
        relogio.estado(t >= 0.66)
        # O próximo da fila só olha para o relógio depois que a batida entra
        fila[0].soltar()
        fila[0].desce("L")
        fila[0].desce("R", 0.16)
        fila[0].vira("Head", (0, 0, 1), 16 * suave(t, 0.7, 1))

    return instante, {"ponto": (0.12, -0.04, 1.58)}


def integracao():
    dentro()
    x, y = 0.1, -0.5
    for lado in (-0.31, 0.31):
        caixa(preto, (0.03, 0.9, 2.05), (x + lado, y, 1.03), 0.004)
    caixa(preto, (0.65, 0.9, 0.04), (x, y, 2.06), 0.004)
    caixa(preto, (0.6, 0.02, 2), (x, y + 0.4, 1.03), 0)
    frente = y - 0.41
    leds, cabos = [], []
    chapa = mat("equipamento", (0.03, 0.034, 0.038), 0.4, 0.4)
    for i in range(22):
        z = 0.2 + i * 0.083
        painel = i in (9, 12)
        caixa(cinza if painel else chapa, (0.56, 0.1 if painel else 0.6, 0.076), (x, frente + (0.05 if painel else 0.3), z), 0.004)
        if painel:
            for j in range(12):
                caixa(vidro_escuro, (0.026, 0.006, 0.022), (x - 0.235 + j * 0.0427, frente - 0.001, z), 0.002)
            continue
        for j in range(3 if i % 3 else 8):
            m = mat("led do rack", VERDE, 0.4, luz=0)
            caixa(m, (0.009, 0.003, 0.005), (x - 0.24 + j * 0.018, frente - 0.001, z + 0.018), 0)
            leds.append((i / 22 + j * 0.01, m))
        for j in range(9):
            caixa(vidro_escuro, (0.04, 0.003, 0.034), (x - 0.02 + j * 0.03, frente - 0.0005, z - 0.004), 0.001)
    z0, z1 = 0.2 + 9 * 0.083, 0.2 + 12 * 0.083
    cores = [mat("cabo", c, 0.45) for c in ((0.03, 0.12, 0.35), (0.6, 0.6, 0.6), (0.75, 0.4, 0.02))]
    brilho = mat("dado", VERDE, 0.4, luz=4)
    for j in range(12):
        px = x - 0.235 + j * 0.0427
        curva = [(px, frente, z0), (px + 0.004, frente - 0.07, z0 - 0.015), (px + 0.018 * math.sin(j * 2.1), frente - 0.1 - 0.012 * (j % 3), (z0 + z1) / 2 - 0.05), (px + 0.004, frente - 0.07, z1 - 0.02), (px, frente, z1)]
        fio(cores[j % 3], 0.0048, curva, reto=False)
        if j % 2 == 0:
            cabos.append(fio(brilho, 0.0056, curva, reto=False))
    camera((-0.75, -2.0, 1.32), (-0.12, -0.7, 1.1), 42, (0.05, -0.95, 1.08), 2.8)

    def instante(t):
        for i, c in enumerate(cabos):
            k = suave(t, i * 0.06, 0.55 + i * 0.06)
            c.hide_render = k == 0
            c.data.bevel_factor_end = k
        for quando, m in leds:
            acender(m, VERDE, 9 * suave(t, 0.35 + quando * 0.45, 0.45 + quando * 0.45))

    return instante, {"integracao": (0.1, -0.91, 1.07)}



# ---------------------------------------------------------------- ilustrações dos projetos, só com t = 1


def visto(onde, k, m):
    """O sinal de conferido, de frente para -y."""
    return [caixa(m, (0.022 * k, 0.001, 0.006 * k), (onde[0] - 0.017 * k, onde[1], onde[2] + 0.003 * k), 0, (0, math.radians(45), 0)), caixa(m, (0.046 * k, 0.001, 0.006 * k), (onde[0] + 0.008 * k, onde[1], onde[2] + 0.011 * k), 0, (0, math.radians(-52), 0))]


def financeiro():
    dentro()
    tampo = mat("tampo", (0.62, 0.42, 0.24), 0.5)
    caixa(tampo, (2.2, 0.8, 0.045), (0.05, -0.46, 0.74), 0.008)
    for x in (-0.95, 1.05):
        caixa(grafite, (0.05, 0.7, 0.72), (x, -0.46, 0.36), 0.004)
    # O monitor, com a lista do mês já conferida
    mx, mz = 0.2, 1.2
    caixa(preto, (0.98, 0.04, 0.62), (mx, -0.3, mz), 0.012)
    caixa(grafite, (0.09, 0.04, 0.2), (mx, -0.27, 0.85), 0.004)
    caixa(grafite, (0.34, 0.2, 0.015), (mx, -0.3, 0.77), 0.006)
    caixa(mat("tela do monitor", (0.9, 0.94, 0.95), 0.4, luz=1.4), (0.94, 0.002, 0.58), (mx, -0.3215, mz), 0)
    faixa = mat("faixa verde", (0.012, 0.35, 0.14), 0.4, luz=1.6)
    claro, escuro = mat("letra clara", BRANCO, 0.4, luz=3), mat("letra azul", (0.02, 0.09, 0.36), 0.4, luz=1)
    caixa(faixa, (0.94, 0.001, 0.13), (mx, -0.3235, mz + 0.225), 0)
    texto("Mês fechado", (mx - 0.4, -0.3245, mz + 0.225), 0.075, claro).data.align_x = "LEFT"
    for i, nome in enumerate(("Boletos", "Baixas", "Cobranças")):
        z = mz + 0.09 - i * 0.135
        o = texto(nome, (mx - 0.4, -0.3235, z), 0.062, escuro)
        o.data.align_x, o.data.offset = "LEFT", 0.0015
        caixa(faixa, (0.1, 0.001, 0.085), (mx + 0.36, -0.3235, z), 0)
        visto((mx + 0.36, -0.3245, z - 0.004), 1.15, claro)
        if i:
            caixa(mat("linha", (0.45, 0.52, 0.54), 0.4, luz=1), (0.84, 0.001, 0.003), (mx, -0.3235, z + 0.067), 0)
    caixa(cinza, (0.42, 0.14, 0.018), (0.02, -0.6, 0.772), 0.005)
    caixa(branco, (0.06, 0.1, 0.03), (0.38, -0.62, 0.778), 0.012)
    cilindro(amarelo, 0.04, 0.095, (0.88, -0.5, 0.81))
    for i in range(5):  # a pilha de papel que sobrou
        caixa(branco, (0.21, 0.297, 0.006), (-0.62, -0.42, 0.766 + i * 0.007), 0, (0, 0, 0.05 * math.sin(i * 2)))
    # Três horas no relógio
    cilindro(preto, 0.17, 0.03, (-0.78, -0.02, 1.9), (math.pi / 2, 0, 0))
    cilindro(branco, 0.15, 0.034, (-0.78, -0.022, 1.9), (math.pi / 2, 0, 0))
    caixa(preto, (0.014, 0.004, 0.115), (-0.78, -0.042, 1.95), 0)
    caixa(preto, (0.08, 0.004, 0.016), (-0.745, -0.042, 1.9), 0)
    # Sentada: as pernas ficam atrás da cadeira e da mesa
    p = Pessoa("business-female-03", (-0.12, -1.02, -0.42), FILA)
    p.vira("Spine1", (1, 0, 0), 5)
    p.vira("Head", (1, 0, 0), 4)
    p.leva("R", (0.3, -0.72, 0.83), (-0.5, -0.3, -1))
    p.leva("L", (-0.12, -0.72, 0.83), (0.5, -0.3, -1))
    caixa(grafite, (0.46, 0.05, 0.5), (-0.12, -1.24, 0.8), 0.04)
    camera((0.95, -2.75, 1.62), (0.08, -0.45, 1.16), 40)
    return lambda t: None, {}


def estoque():
    dentro()
    x0, x1, fundo = -1.6, 1.0, -0.28
    for x in (x0, -0.3, x1):
        for y in (-0.03, -0.53):
            caixa(grafite, (0.05, 0.04, 2.5), (x, y, 1.25), 0.003)
    tabua = mat("prateleira", (0.7, 0.36, 0.03), 0.5)
    papelao = [mat("papelão", c, 0.7) for c in ((0.52, 0.31, 0.15), (0.6, 0.38, 0.2), (0.44, 0.25, 0.12))]
    bandejas = [mat("bandeja", c, 0.45) for c in ((0.02, 0.16, 0.5), (0.75, 0.42, 0.02), (0.03, 0.36, 0.22))]
    for n, z in enumerate((0.25, 0.86, 1.47, 2.08)):
        caixa(tabua, (x1 - x0 + 0.05, 0.54, 0.06), ((x0 + x1) / 2, fundo, z), 0.004)
        x, i = x0 + 0.06, 0
        while x < x1 - 0.2:
            larg, alt = 0.24 + 0.1 * ((i * 7 + n * 3) % 3) / 2, 0.24 + 0.09 * ((i * 5 + n) % 4) / 3
            meio = x + larg / 2
            vaga = n == 2 and -0.9 < meio < -0.4  # de onde a caixa saiu
            if abs(meio + 0.3) > larg / 2 + 0.03 and meio + larg / 2 < x1 - 0.03 and not vaga:
                de_bandeja = n in (1, 3) and i % 2 == 0
                m = bandejas[(i + n) % 3] if de_bandeja else papelao[(i + n) % 3]
                caixa(m, (larg - 0.02, 0.42, alt * (0.6 if de_bandeja else 1)), (meio, fundo - 0.03, z + 0.03 + alt * (0.3 if de_bandeja else 0.5)), 0.008)
                caixa(branco, (0.09, 0.002, 0.05), (meio, fundo - 0.242, z + 0.03 + alt * 0.3), 0)
            x, i = x + larg + 0.015, i + 1
    saida = Leitor(x1 + 0.34, 0, 1.5, "", "Saída registrada", 1.7)
    saida.estado(True)
    p = Pessoa("male-adult-13", (-0.1, -1.0, 0), math.pi / 2 + 0.2)
    p.vira("Head", (1, 0, 0), 14)
    # A caixa que sai, segura pelos dois lados
    frente, lado = p._direcao((0, 1, 0)), p._direcao((1, 0, 0))
    meio = Vector((-0.1, -1.0, 1.16)) + frente * 0.42
    caixa(papelao[1], (0.36, 0.28, 0.24), meio, 0.008, (0, 0, p.giro))
    caixa(amarelo, (0.362, 0.05, 0.242), meio, 0.008, (0, 0, p.giro))
    for l, k in (("L", 1), ("R", -1)):
        p.leva(l, meio + lado * k * 0.21 - frente * 0.1 - Vector((0, 0, 0.05)), (k * 0.7, -0.5, -1))
    camera((0.55, -3.7, 1.5), (0.22, -0.4, 1.3), 40)
    return lambda t: None, {}


def ingresso():
    ceu("kloofendal_48d_partly_cloudy_puresky", 110, 1)
    caixa(textura("concrete_floor_worn_001", 2.2), (80, 80, 0.1), (0, 0, -0.05), 0)
    # O palco ao fundo e o público na frente dele
    caixa(preto, (9, 4, 1.1), (0.6, 13, 0.55), 0)
    caixa(mat("fundo do palco", (0.03, 0.10, 0.32), 0.6), (8.4, 0.2, 3.7), (0.6, 14.6, 2.95), 0)
    for x in (-3.9, 5.1):
        caixa(grafite, (0.35, 0.35, 5.1), (x, 11.4, 2.55), 0)
        for i in range(3):
            caixa(preto, (0.9, 0.7, 0.8), (x, 11, 2.4 + i * 0.85), 0.05)
    caixa(grafite, (9.4, 0.4, 0.4), (0.6, 11.4, 5.1), 0)
    for i, c in enumerate(((1, 0.55, 0.02), VERDE, (1, 0.2, 0.1), (1, 0.55, 0.02), VERDE, (1, 0.2, 0.1), (1, 0.55, 0.02))):
        cilindro(mat("refletor", c, 0.4, luz=6), 0.2, 0.3, (-2.7 + i * 1.1, 11.1, 4.72), (0.5, 0, 0))
    publico = mat("público", (0.05, 0.075, 0.10), 0.8)
    for i in range(44):
        x, y = -5.6 + (i % 22) * 0.56 + 0.13 * math.sin(i * 5), 7.2 + (i // 22) * 0.9 + 0.25 * math.sin(i * 3)
        z = 1.55 + 0.1 * math.sin(i * 7)
        esfera(publico, 0.13, (x, y, z))
        caixa(publico, (0.44, 0.26, 1.2), (x, y, z - 0.78), 0.12)
    vende, compra = Pessoa("business-male-06", (-0.56, 0, 0), math.pi / 2 + 0.25), Pessoa("business-female-01", (0.56, 0.02, 0), -math.pi / 2 - 0.25)
    bilhete = (0.02, -0.12, 1.2)
    for p, k in ((vende, -1), (compra, 1)):
        p.vira("Head", (1, 0, 0), 8)
        p.desce("L" if k < 0 else "R", 0.1)
    vende.leva("R", (-0.19, -0.13, 1.17), (-0.5, -0.2, -1))
    vende.fecha("R", 16)
    compra.leva("L", (0.23, -0.11, 1.17), (0.5, -0.2, -1))
    compra.fecha("L", 16)
    caixa(mat("ingresso", (1, 0.62, 0.03), 0.4), (0.24, 0.003, 0.1), bilhete, 0.004)
    caixa(preto, (0.01, 0.0036, 0.1), (bilhete[0] + 0.055, bilhete[1], bilhete[2]), 0)
    for dz in (0.02, -0.012):
        caixa(preto, (0.09, 0.0036, 0.014), (bilhete[0] - 0.02, bilhete[1], bilhete[2] + dz), 0)
    camera((0.25, -2.7, 1.5), (0, 0, 1.4), 45)
    return lambda t: None, {}


CENAS = {"geral": geral, "ponto": ponto, "integracao": integracao, "acesso": acesso, "camera": camera_do_teto, "pela-camera": pela_camera, "cancela": cancela, "sensores": sensores, "financeiro": financeiro, "estoque": estoque, "ingresso": ingresso}
