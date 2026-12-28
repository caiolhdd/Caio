# Cenas do topo e dos serviços

Cada cena é montada em 3D no Blender, sai em camadas (cor, luz, distância) e vira desenho: cor chapada, dois tons de sombra e névoa ao longe. A câmera anda de lado, por isso o que está perto passa na frente do que está longe.

- `kit.py`: materiais, pessoas e equipamentos
- `cenas.py`: o que acontece em cada cena, de `t = 0` a `t = 1`
- `passes.py`: roda no Blender e grava as camadas de cada instante
- `desenho.py`: transforma as camadas em desenho
- `quadros.py`: grava as imagens em `public/img/cenas/` e as posições em `src/portaria/marcas.json`

São 22 instantes por cena, igualmente espaçados; `pela-camera` usa só `t = 1`. As ilustrações dos projetos (`fila`, `financeiro`, `estoque` e `ingresso`) também, em 1440 × 1200.

```sh
pip install bpy opencv-python OpenEXR numpy   # bpy pede a versão do Python do Blender
T=$(python -c "print(','.join(f'{i/21:.4f}' for i in range(22)))")
ACERVO=<pasta do acervo> python -I passes.py ponto /tmp/passes 1920 1080 "$T"
python quadros.py ponto /tmp/passes ..
```

O `ACERVO` fica fora do repositório, por causa do tamanho: `av/` com as pessoas e `tex/` com texturas e céus.

## Créditos

- Pessoas: [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox), © 2020 Microsoft, [licença MIT](https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md).
- Texturas e céus: [Poly Haven](https://polyhaven.com), CC0.
