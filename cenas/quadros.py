"""Desenha os quadros de uma cena e grava as imagens do site.

python quadros.py <cena> <pasta dos passes> <raiz do site>
"""

import json
import sys
from functools import partial
from multiprocessing import Pool
from pathlib import Path

import cv2

from desenho import desenhar, ler, paleta

LARGURAS = {"g": 1920, "p": 1440}  # computador e celular
ILUSTRACOES = ("fila", "financeiro", "estoque", "ingresso")  # um quadro só, ao lado do texto do projeto
QUALIDADE = [cv2.IMWRITE_WEBP_QUALITY, 82]


def gravar(pasta, pal, nome, item):
    i, exr = item
    quadro = cv2.cvtColor(desenhar(ler(exr), pal, nome), cv2.COLOR_RGB2BGR)
    for letra, w in LARGURAS.items():
        menor = quadro if w == quadro.shape[1] else cv2.resize(quadro, (w, w * 9 // 16), interpolation=cv2.INTER_AREA)
        cv2.imwrite(f"{pasta}/{letra}{i:02}.webp", menor, QUALIDADE)


if __name__ == "__main__":
    nome, passes, site = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
    exrs = sorted(map(str, passes.glob(f"{nome}-[01].????.exr")))
    if nome in ILUSTRACOES:
        d = ler(exrs[0])
        cv2.imwrite(str(site / f"public/img/projetos/{nome}.webp"), cv2.cvtColor(desenhar(d, paleta([d], nome), nome), cv2.COLOR_RGB2BGR), QUALIDADE)
        sys.exit()
    pasta = site / "public/img/cenas" / nome
    pasta.mkdir(parents=True, exist_ok=True)
    pal = paleta([ler(p) for p in sorted({exrs[0], exrs[len(exrs) // 2], exrs[-1]})], nome)
    with Pool(3) as p:
        p.map(partial(gravar, pasta, pal, nome), enumerate(exrs))
    if nome != "pela-camera":
        arquivo = site / "src/portaria/marcas.json"
        marcas = json.loads(arquivo.read_text()) if arquivo.exists() else {}
        marcas[nome] = json.loads((passes / f"{nome}.json").read_text())
        arquivo.write_text(json.dumps(marcas, separators=(",", ":")) + "\n")
