"""Transforma os dados de uma cena em desenho: cor chapada, dois tons de sombra e névoa no que está longe."""

import cv2
import numpy as np
import OpenEXR

CEU = np.array([0xDD, 0xE5, 0xE7], np.float32)  # o mesmo --color-ceu da página
SOMBRA = np.array([0.67, 0.76, 0.90], np.float32)
# Onde a névoa começa e em quantos metros ela toma conta, em cada cena
NEVOA = {"geral": (14, 40), "sistema": (30, 30), "ponto": (30, 30), "nr1": (30, 30), "integracao": (30, 30), "fila": (3.4, 16), "acesso": (5, 22), "camera": (6, 24), "pela-camera": (8, 30), "cancela": (7, 24), "sensores": (6, 24), "financeiro": (6, 30), "estoque": (6, 30), "ingresso": (6, 34)}

# Quanto do detalhe some, em pixels de um quadro de 1920. De longe, quase nada pode sumir
LISO = {"geral": ((3,), 4), "cancela": ((5,), 7), "sensores": ((5,), 7)}
DE_PERTO = ((7, 5), 11)


def srgb(x):
    return np.where(x <= 0.0031308, 12.92 * x, 1.055 * np.clip(x, 0, None) ** (1 / 2.4) - 0.055)


def ler(caminho):
    d = {}
    for parte in OpenEXR.File(caminho, separate_channels=True).parts:
        passe = parte.name().split(".")[-1]
        for canal, v in parte.channels.items():
            d[f"{passe}.{canal.split('.')[-1]}"] = v.pixels.astype(np.float32)
    rgb = lambda p: np.stack([d[f"{p}.{c}"] for c in "RGB"], -1)
    return {"cor": rgb("Diffuse Color"), "metal": rgb("Glossy Color"), "sol": rgb("Diffuse Direct"), "luz": rgb("Emission"), "longe": d["Depth.Z"], "alfa": d["Combined.A"]}


def cores(d, nome):
    c = np.where(d["cor"].sum(-1, keepdims=True) < 0.02, d["metal"] * 1.05, d["cor"])
    a = (np.clip(srgb(c), 0, 1) * 255).astype(np.uint8)
    medianas, area = LISO.get(nome, DE_PERTO)
    for k in medianas:
        a = cv2.medianBlur(a, k)
    return cv2.pyrMeanShiftFiltering(a, area, 26)  # junta a textura do tecido e do cabelo em áreas lisas


def paleta(quadros, nome, tons=22):
    """As cores saem da cena uma vez só, para não piscarem entre um quadro e outro."""
    sorteio = np.random.default_rng(3)
    p = np.concatenate([cv2.cvtColor(cores(d, nome), cv2.COLOR_RGB2LAB)[d["alfa"] > 0.5].astype(np.float32) for d in quadros])
    cv2.setRNGSeed(3)
    return cv2.kmeans(p[sorteio.choice(len(p), 60000)], tons, None, (3, 30, 0.5), 3, cv2.KMEANS_PP_CENTERS)[2]


def chapar(a, pal):
    lab = cv2.cvtColor(a, cv2.COLOR_RGB2LAB).astype(np.float32)
    perto = np.stack([((lab - c) ** 2).sum(-1) for c in pal], -1).argmin(-1).astype(np.uint8)
    for _ in range(2):
        perto = cv2.medianBlur(perto, 3)
    return cv2.cvtColor(pal.astype(np.uint8)[None], cv2.COLOR_LAB2RGB)[0].astype(np.float32)[perto]


def desenhar(d, pal, nome):
    c = chapar(cores(d, nome), pal)
    m = c.mean(-1, keepdims=True)
    c = np.clip((m + (c - m) * 1.5) * 1.12, 0, 255)
    claro = cv2.medianBlur((np.clip(d["sol"].mean(-1), 0, 1) * 255).astype(np.uint8), 7)
    claro = np.clip((cv2.GaussianBlur(claro.astype(np.float32) / 255, (0, 0), 1.6) - 0.22) * 7, 0, 1)[..., None]
    im = c * claro + c * SOMBRA * (1 - claro)
    forte = d["luz"].max(-1, keepdims=True)
    aceso = np.clip(forte * 3, 0, 1)
    im = im * (1 - aceso) + np.clip(srgb(d["luz"] / (1 + forte * 0.35)), 0, 1) * 255 * aceso
    comeca, toma = NEVOA[nome]
    nevoa = (1 - np.exp(-np.clip(d["longe"] - comeca, 0, None) / toma))[..., None] * (1 - aceso)
    im = im * (1 - nevoa) + CEU * nevoa
    alfa = d["alfa"][..., None]
    im = np.clip(im * alfa + CEU * (1 - alfa), 0, 255).astype(np.uint8)
    return cv2.GaussianBlur(im, (3, 3), 0.7)  # tira o serrilhado das áreas chapadas
