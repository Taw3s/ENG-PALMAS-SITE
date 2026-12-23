"""Junta os quadros de obra.py em um arquivo por vista e grava a lista de tamanhos e cores de fundo.

Uso: python montar.py PASTA_DOS_PNG   (precisa de: pip install pillow)
"""
import io, json, pathlib, sys
from PIL import Image

origem, destino = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).parent.parent / 'src' / 'cena'
destino.mkdir(parents=True, exist_ok=True)
lista = {}
for vista, qualidade in (('g', 70), ('p', 66)):
    pacote, tamanhos, fundos = b'', [], []
    for f in sorted(origem.glob(f'{vista}-*.png')):
        im = Image.open(f).convert('RGB'); L, A = im.size
        b = io.BytesIO(); im.save(b, 'WEBP', quality=qualidade, method=5)
        pacote += b.getvalue(); tamanhos.append(b.tell())
        # cor média da borda de cima: o fundo da seção acompanha a imagem
        fundos.append('#%02x%02x%02x' % im.crop((0, 0, L, 12)).resize((1, 1), Image.BOX).getpixel((0, 0)))
    (destino / f'obra-{vista}.bin').write_bytes(pacote)
    im.save(destino / f'obra-{vista}.webp', quality=82, method=6)  # quadro final, parado
    lista[vista] = {'largura': L, 'altura': A, 'tamanhos': tamanhos, 'fundos': fundos}
    print(vista, len(tamanhos), 'quadros,', len(pacote) // 1024, 'KB')
(destino / 'quadros.json').write_text(json.dumps(lista, separators=(',', ':')) + '\n')
