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


def dentro(parede=None):
    """Área interna: parede clara, piso de cimento e o galpão ao fundo."""
    ceu("empty_warehouse_01", 90, 0.9)
    caixa(textura("concrete_floor_worn_001", 2.2), (24, 24, 0.1), (0, -8, -0.05), 0)
    caixa(parede or textura("plastered_wall_02", 2.2, (1.2, 1.21, 1.22), 0.5), (14, 0.25, 3.4), (0, 0.125, 1.7), 0.004)
    caixa(grafite, (14, 0.02, 0.12), (0, -0.01, 0.06), 0.003)
    luz((2.2, -3.4, 3.2), (0, -0.5, 1.2), 2.4, 130, (1, 0.96, 0.9))


def mesa(x0, x1, frente=-0.86):
    meio, larg = (x0 + x1) / 2, x1 - x0
    caixa(mat("tampo", (0.62, 0.42, 0.24), 0.5), (larg, -frente - 0.06, 0.045), (meio, (frente - 0.06) / 2, 0.74), 0.008)
    for x in (x0 + 0.08, x1 - 0.08):
        caixa(grafite, (0.05, -frente - 0.16, 0.72), (x, (frente - 0.06) / 2, 0.36), 0.004)


def sentada(nome, x, y, giro=0.0, alvo=None):
    """De costas ou de perfil, na cadeira: as pernas ficam atrás do encosto e da mesa."""
    p = Pessoa(nome, (x, y, -0.42), FILA + giro)
    p.vira("Spine1", (1, 0, 0), 5)
    p.vira("Head", (1, 0, 0), 4)
    lado, frente = p._direcao((1, 0, 0)), p._direcao((0, 1, 0))
    for l, k in (("L", 1), ("R", -1)):
        p.leva(l, alvo[l] if alvo else Vector((x, y, 0.83)) + frente * 0.33 + lado * k * 0.15, (k * 0.5, -0.3, -1))
    caixa(grafite, (0.46, 0.05, 0.5), Vector((x, y, 0.8)) - frente * 0.22, 0.04, (0, 0, p.giro))
    return p


def vaso(x, y, z, k=1.0):
    cilindro(mat("vaso", (0.80, 0.78, 0.72), 0.6), 0.1 * k, 0.2 * k, (x, y, z + 0.1 * k))
    folha = mat("folha", (0.03, 0.30, 0.14), 0.6)
    for i in range(9):
        giro, abre = i * 2.4, 0.25 + 0.5 * (i % 3) / 2
        o = esfera(folha, 0.075 * k, (x + 0.16 * k * abre * math.cos(giro), y + 0.16 * k * abre * math.sin(giro), z + (0.44 - 0.1 * abre) * k))
        o.scale, o.rotation_euler = (0.42, 0.16, 2.3), (0, abre * 0.95, giro)


def sistema():
    """O topo: quem programa, o código de um lado e o sistema se montando do outro."""
    dentro(mat("parede cor do céu", (0.585, 0.627, 0.632), 0.9))  # sai na cor de fundo da página
    mesa(-0.85, 1.8)
    codigo = Monitor((-0.07, -0.3, 1.24), 0.78, 0.5, 0.1, FUNDO_ESCURO, pe=0.21)
    pronto = Monitor((1.13, -0.3, 1.27), 0.94, 0.56, -0.08, pe=0.21)
    cores = (TELA_VERDE, TELA_CLARA, TELA_AMARELA, TELA_CLARA, TELA_LARANJA)
    for i in range(11):
        x, quando = -0.34 + 0.045 * (0, 1, 2, 2, 1, 0, 0, 1, 2, 1, 0)[i], 0.02 + i * 0.075
        for j in range(1 + (i * 3 + 1) % 3):
            larg = 0.07 + 0.05 * ((i * 5 + j * 3) % 4)
            codigo.bloco(cores[(i + j * 2) % 5], x + larg / 2, 0.2 - i * 0.04, larg, 0.017, quando + j * 0.02 if i > 3 else None, "x")
            x += larg + 0.018
    # Menu, números, gráfico e lista: cada parte entra quando o código dela fica pronto
    pronto.bloco(TELA_AZUL, -0.385, 0, 0.17, 0.56)
    for i in range(5):
        pronto.bloco(TELA_BRANCA if i == 0 else TELA_CLARA, -0.385, 0.2 - i * 0.055, 0.11, 0.016, None)
    pronto.letra("Seu sistema", -0.26, 0.215, 0.05)
    for i, m in enumerate((TELA_VERDE, TELA_AMARELA, TELA_AZUL)):
        x = -0.175 + i * 0.225
        pronto.bloco(m, x, 0.11, 0.2, 0.1, 0.2 + i * 0.07)
        pronto.bloco(TELA_BRANCA, x - 0.04, 0.125, 0.09, 0.02, 0.26 + i * 0.07, "x")
        pronto.bloco(TELA_BRANCA, x - 0.055, 0.09, 0.06, 0.01, 0.28 + i * 0.07, "x")
    for i, alto in enumerate((0.09, 0.13, 0.11, 0.17, 0.15, 0.22)):
        pronto.bloco(TELA_VERDE if i == 5 else TELA_CLARA, -0.25 + i * 0.055, -0.235 + alto / 2, 0.036, alto, 0.42 + i * 0.05, "z")
    for i in range(3):
        z = 0.005 - i * 0.09
        pronto.bloco(TELA_CLARA, 0.215, z, 0.16, 0.018, 0.55 + i * 0.1, "x")
        pronto.visto(0.375, z, 0.06, 0.62 + i * 0.1)
    p = sentada("business-male-06", 0.46, -1.12, -0.04)
    caixa(cinza, (0.42, 0.14, 0.018), (0.46, -0.72, 0.772), 0.005)
    cilindro(amarelo, 0.04, 0.095, (1.6, -0.62, 0.81))
    vaso(-0.68, -0.42, 0.762, 0.9)
    # Um armário baixo à esquerda, para o olhar entrar por ele
    caixa(mat("armário", (0.76, 0.72, 0.64), 0.6), (1.5, 0.45, 0.62), (-1.95, -0.26, 0.31), 0.008)
    for x in (-2.32, -1.58):
        caixa(grafite, (0.16, 0.012, 0.014), (x, -0.492, 0.5), 0.003)
    for i, m in enumerate((TELA_AZUL, amarelo, borracha, grafite, amarelo, TELA_AZUL)):
        caixa(m if m not in (TELA_AZUL,) else mat("livro", (0.02, 0.16, 0.5), 0.5), (0.045, 0.2, 0.25 + 0.03 * (i % 3)), (-1.6 + i * 0.05, -0.26, 0.745 + 0.015 * (i % 3)), 0.003)
    camera((-0.25, -4.6, 1.42), (0.05, -0.4, 1.3), 50, desvio=(0.022, 0.078))

    def instante(t):
        codigo.mostra(t)
        pronto.mostra(t)

    return instante, {}


def ponto():
    """O cartão de ponto se preenche sozinho e fecha as horas da semana."""
    dentro()
    mesa(-1.2, 1.4)
    tela = Monitor((0.3, -0.3, 1.27), 1.0, 0.6, -0.1, pe=0.2)
    tela.bloco(TELA_AZUL, 0, 0.245, 1, 0.11)
    tela.letra("Cartão de ponto", -0.46, 0.245, 0.058, TELA_BRANCA)
    for i, dia in enumerate(("Seg", "Ter", "Qua", "Qui", "Sex")):
        z = 0.14 - i * 0.068
        if i:
            tela.bloco(TELA_CLARA, 0, z + 0.034, 0.92, 0.002)
        tela.letra(dia, -0.46, z, 0.042)
        for j, hora in enumerate(("08:00", "12:00", "13:00", "17:00")):
            tela.letra(hora, -0.32 + j * 0.155, z, 0.042, TELA_AZUL, 0.05 + i * 0.11 + j * 0.025)
        tela.letra("8h", 0.37, z, 0.045, TELA_VERDE, 0.17 + i * 0.11)
    tela.bloco(TELA_VERDE, 0, -0.245, 1, 0.11, 0.74, "x")
    tela.letra("40h prontas para a folha", -0.46, -0.245, 0.05, TELA_BRANCA, 0.84)
    sentada("business-female-01", -0.28, -1.05, -0.22)
    caixa(cinza, (0.42, 0.14, 0.018), (-0.2, -0.66, 0.772), 0.005)
    cilindro(amarelo, 0.04, 0.095, (0.98, -0.6, 0.81))
    camera((0.75, -2.75, 1.5), (0.02, -0.4, 1.2), 30, desvio=(-0.183, 0))
    return tela.mostra, {"ponto": (0.7, -0.33, 1.515)}


def nr1():
    """O mapa de risco acende por setor, e a pior casa vira plano de ação."""
    dentro()
    tela = Monitor((0.18, -0.06, 1.62), 1.55, 0.92)
    tela.letra("Riscos por setor", -0.72, 0.375, 0.085)
    cores = {"b": TELA_VERDE, "m": TELA_AMARELA, "a": TELA_LARANJA}
    for i, (setor, riscos) in enumerate((("Vendas", "bmbbm"), ("Produção", "bbmab"), ("Logística", "mbbbb"), ("RH", "bbbmb"))):
        z = 0.235 - i * 0.135
        tela.letra(setor, -0.72, z, 0.062)
        for j, r in enumerate(riscos):
            tela.bloco(cores[r], -0.24 + j * 0.2, z, 0.18, 0.115, 0.04 + j * 0.07 + i * 0.05)
    tela.bloco(TELA_AZUL, 0, -0.36, 1.55, 0.2, 0.6, "x")
    tela.letra("Plano de ação com prazo", -0.72, -0.36, 0.08, TELA_BRANCA, 0.7)
    tela.visto(0.66, -0.36, 0.1, 0.8)
    mostra = Pessoa("business-female-03", (1.1, -0.72, 0), FILA + 0.75)
    camera((0.7, -3.7, 1.5), (-0.06, -0.4, 1.38), 36, desvio=(-0.06, 0))

    def instante(t):
        tela.mostra(t)
        k = suave(t, 0.45, 0.75)
        mostra.soltar()
        mostra.desce("R", 0.1)
        mostra.desce("L", 0.1)
        solto = mostra.osso("L Hand")
        mostra.leva("L", solto.lerp(Vector((0.78, -0.28, 1.6)), k), (0.5, -0.2, -1))

    return instante, {"nr1": (0.42, -0.1, 1.72)}


def integracao():
    """O mesmo dado sai de um programa e chega sozinho ao outro."""
    dentro()
    mesa(-1.3, 1.5)
    sai, chega = Monitor((-0.1, -0.34, 1.2), 0.6, 0.48, 0.16, pe=0.19), Monitor((0.64, -0.34, 1.2), 0.6, 0.48, -0.16, pe=0.19)
    for tela, titulo, m in ((sai, "Vendas", TELA_AZUL), (chega, "Financeiro", TELA_VERDE)):
        tela.bloco(m, 0, 0.19, 0.6, 0.1)
        tela.letra(titulo, -0.27, 0.19, 0.056, TELA_BRANCA)
    linhas = ("Cliente", "Pedido", "Boleto")
    for i, nome in enumerate(linhas):
        z = 0.06 - i * 0.115
        for tela in (sai, chega):
            tela.bloco(TELA_CLARA, 0, z - 0.056, 0.54, 0.002)
        sai.letra(nome, -0.27, z, 0.054)
        sai.bloco(TELA_CLARA, 0.16, z, 0.2, 0.022)
        chega.letra(nome, -0.27, z, 0.054, TELA_AZUL, 0.3 + i * 0.2)
        chega.visto(0.22, z, 0.072, 0.36 + i * 0.2)
    # O caminho entre as telas, e os dados que passam por ele
    curva = [(-0.1 + 0.74 * i / 24, -0.36 - 0.1 * math.sin(math.pi * i / 24), 1.45 + 0.24 * math.sin(math.pi * i / 24)) for i in range(25)]
    fio(mat("caminho", (0.02, 0.09, 0.36), 0.5), 0.007, curva)
    brilho = mat("dado", VERDE, 0.4, luz=3)
    dados = [caixa(brilho, (0.1, 0.02, 0.07), (0, 0, 0), 0.012) for _ in linhas]
    vaso(1.3, -0.4, 0.762, 0.9)
    caixa(cinza, (0.42, 0.14, 0.018), (0.2, -0.68, 0.772), 0.005)
    camera((0.35, -2.75, 1.42), (-0.02, -0.4, 1.22), 34, desvio=(-0.105, 0))

    def instante(t):
        sai.mostra(t)
        chega.mostra(t)
        for i, o in enumerate(dados):
            k = (t - 0.02 - i * 0.2) / 0.3
            o.hide_render = not 0 < k < 1
            a = min(1, max(0, k)) * 24
            n = min(23, int(a))
            o.location = Vector(curva[n]).lerp(Vector(curva[n + 1]), a - n)

    return instante, {"integracao": (0.27, -0.46, 1.69)}


# ---------------------------------------------------------------- ilustrações dos projetos, só com t = 1


def visto(onde, k, m):
    """O sinal de conferido, de frente para -y."""
    return [caixa(m, (0.022 * k, 0.001, 0.006 * k), (onde[0] - 0.017 * k, onde[1], onde[2] + 0.003 * k), 0, (0, math.radians(45), 0)), caixa(m, (0.046 * k, 0.001, 0.006 * k), (onde[0] + 0.008 * k, onde[1], onde[2] + 0.011 * k), 0, (0, math.radians(-52), 0))]


def fila():
    dentro()
    relogio = Leitor(0.12, 0, 1.4, "Aproxime o crachá", "Ponto registrado", 1.25)
    cilindro(aco, 0.012, 1.8, (0.12, -0.012, 2.47))
    primeira = Pessoa("business-female-02", (0, -0.74, 0), FILA)
    cracha = Cracha(primeira)
    resto = [Pessoa("business-male-06", (-0.95, -0.8, 0), math.pi / 2 + 0.12), Pessoa("female-adult-07", (-1.75, -0.92, 0), math.pi / 2 + 0.2), Pessoa("male-adult-13", (-2.6, -0.8, 0), math.pi / 2)]
    for p in resto:
        p.desce("L")
        p.desce("R", 0.16)
    camera((1.75, -1.75, 1.58), (-0.2, -0.42, 1.3), 38, (0.05, -0.45, 1.45), 2.2, desvio=(-0.11, 0))

    def instante(t):
        passar(primeira, cracha, t, (0.155, -0.22, 1.29), (-0.6, -0.2, -1))
        relogio.estado(t >= 0.66)
        # O próximo da fila só olha para o relógio depois que a batida entra
        resto[0].soltar()
        resto[0].desce("L")
        resto[0].desce("R", 0.16)
        resto[0].vira("Head", (0, 0, 1), 16 * suave(t, 0.7, 1))

    return instante, {}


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


CENAS = {"sistema": sistema, "nr1": nr1, "fila": fila, "geral": geral, "ponto": ponto, "integracao": integracao, "acesso": acesso, "camera": camera_do_teto, "pela-camera": pela_camera, "cancela": cancela, "sensores": sensores, "financeiro": financeiro, "estoque": estoque, "ingresso": ingresso}
