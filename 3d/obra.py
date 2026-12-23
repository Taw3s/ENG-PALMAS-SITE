"""Cena "da planta à obra": um prédio genérico sobe da planta baixa e termina aceso. Não representa obra real.

Uso: python obra.py PASTA [--vista g|p] [--quadros 80] [--so 0,30,79] [--amostras 8]
g é a versão deitada, para computador; p é a versão em pé, para celular.
Precisa de Python 3.13 e: pip install bpy==5.3.1
"""
import argparse, math, os
import bpy
from mathutils import Vector

ap = argparse.ArgumentParser()
ap.add_argument('pasta')
ap.add_argument('--vista', default='g', choices='gp')
ap.add_argument('--quadros', type=int, default=80)
ap.add_argument('--so', default='')
ap.add_argument('--amostras', type=int, default=8)
op = ap.parse_args()

bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context.scene


def lim(x, a=0., b=1.):
    return max(a, min(b, x))


def trecho(t, a, b):
    """Quanto do trecho a-b já passou, com começo e fim suaves."""
    x = lim((t - a) / (b - a))
    return x * x * (3 - 2 * x)


def cor(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v)


def material(nome, base, rug=.7, luz=None, forca=0.):
    m = bpy.data.materials.new(nome)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*cor(base), 1)
    b.inputs['Roughness'].default_value = rug
    b.inputs['Emission Color'].default_value = (*cor(luz or base), 1)
    b.inputs['Emission Strength'].default_value = forca
    return m


def brilho(m, v):
    m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = v


CHAO = material('chao', '#2a3a60', .9)
PISO = material('piso', '#5a6b94', .8)
PAREDE = material('parede', '#cfd6e6', .8)
PILAR = material('pilar', '#ff7a33', .6)
TELHA = material('telha', '#5f7199', .5)
METAL = material('metal', '#aab6d3', .35)
PORTA = material('porta', '#ff5700', .5)
FOLHA = material('folha', '#3f6b63', .9)
TRONCO = material('tronco', '#5a4a4a', .9)
TRACO = material('traco', '#f4f1ea', .9, forca=1.)
FINO = material('fino', '#8fa3d0', .9, forca=.7)

cubo = bpy.data.meshes.new('cubo')
cubo.from_pydata([(x, y, z) for x in (-.5, .5) for y in (-.5, .5) for z in (0, 1)], [],
                 [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])
passos = []  # cada peça registra aqui o que faz em cada instante


def objeto(malha, mat):
    o = bpy.data.objects.new('o', malha.copy() if malha.materials else malha.copy())
    o.data.materials.clear(); o.data.materials.append(mat)
    C.collection.objects.link(o)
    return o


def caixa(x0, x1, y0, y1, z0, z1, mat):
    o = objeto(cubo, mat)
    o.location = ((x0 + x1) / 2, (y0 + y1) / 2, z0)
    o.scale = (x1 - x0, y1 - y0, z1 - z0)
    return o


def some(o, sim):
    o.hide_render = sim


# ---------- terreno ----------
caixa(-400, 400, -400, 400, -1, 0, CHAO)
piso = caixa(-7.4, 7.4, -3.9, 4.9, 0, .10, PISO)
calcada = caixa(-13, 13, -7.6, -6.1, 0, .06, PISO)
acesso = caixa(-1.1, 1.1, -6.1, -3.9, 0, .06, PISO)
for o, a in ((piso, .20), (calcada, .50), (acesso, .52)):
    alto = o.scale.z
    passos.append(lambda t, o=o, a=a, alto=alto: (some(o, t < a), setattr(o.scale, 'z', max(.001, alto * trecho(t, a, a + .06)))))

# ---------- planta: traços que se desenham no chão ----------
Z = .02


def risco(ax, ay, bx, by, a, d=.07, g=.05, mat=TRACO, z=Z, fim=.42):
    L = math.hypot(bx - ax, by - ay)
    o = objeto(cubo, mat)
    o.rotation_euler.z = math.atan2(by - ay, bx - ax)

    def passo(t):
        k = trecho(t, a, a + d)
        some(o, k <= .001 or t > fim)
        o.location = (ax + (bx - ax) * k / 2, ay + (by - ay) * k / 2, z)
        o.scale = (max(.001, L * k), max(.001, g * (1 - trecho(t, .33, fim))), .012)
    passos.append(passo)


VAOS = (-7, -2.35, 2.35, 7)
for x in VAOS:
    for y0 in range(-6, 8, 1):  # eixos tracejados
        risco(x, y0, x, y0 + .62, -.2, .1, .025, FINO, .012)
for y in (-3.5, -1.5, 4.5):
    for i in range(-10, 10):
        risco(i, y, i + .62, y, -.2, .1, .025, FINO, .012)
for e in (-.12, .12):  # paredes: linha dupla
    risco(-7 - e, 4.5 + e, 7 + e, 4.5 + e, -.09, .12)
    risco(-7 - e, -1.5 - e, -7 - e, 4.5 + e, -.07, .12)
    risco(7 + e, -1.5 - e, 7 + e, 4.5 + e, -.03, .12)
    for a, b in ((-7, -5.6), (-4.4, -1), (.2, 3.6), (4.8, 7)):
        risco(a, -1.5 + e, b, -1.5 + e, -.05 + (a + 7) * .005, .10)
    for x in VAOS[1:3]:
        risco(x + e, 4.5, x + e, -1.5, 0, .10)
for px, s in ((-5.6, 1), (-1, 1), (3.6, 1)):  # portas com o arco de abertura
    risco(px, -1.5, px, -.3, .05, .06, .04)
    for i in range(8):
        a0, a1 = math.pi / 2 * i / 8, math.pi / 2 * (i + 1) / 8
        risco(px + 1.2 * math.sin(a0), -1.5 + 1.2 * math.cos(a0), px + 1.2 * math.sin(a1), -1.5 + 1.2 * math.cos(a1), .06 + i * .006, .01, .03, FINO)
for s in (-4.7, 0, 4.7):  # mesas
    for i in range(3):
        for j in range(3):
            x, y = s - 1.2 + i * 1.2, 1 + j * 1.05
            for q, (a, b, c, d) in enumerate(((-.3, -.2, .3, -.2), (.3, -.2, .3, .2), (.3, .2, -.3, .2), (-.3, .2, -.3, -.2))):
                risco(x + a, y + b, x + c, y + d, .07 + (i + j) * .008, .03, .03, FINO)
risco(-7, 6.1, 7, 6.1, .08, .10, .035, FINO)  # cota
for x in VAOS:
    risco(x - .18, 5.92, x + .18, 6.28, .12, .03, .045, FINO)

# ---------- pilares da varanda: nascem dos quadrados da planta ----------
XP = [-7 + 14 * i / 6 for i in range(7)]
for i, x in enumerate(XP):
    o = caixa(x - .15, x + .15, -3.65, -3.35, 0, 1, PILAR)

    def passo(t, o=o, i=i):
        k = trecho(t, .20 + i * .012, .32 + i * .012)
        some(o, t < .06 + i * .008); o.scale.z = .03 + 3.0 * k
    passos.append(passo)

# ---------- paredes: sobem do chão, da esquerda para a direita ----------
ALT, E = 3.05, .12


def parede(x0, x1, y0, y1, z0=0., z1=ALT):
    o = caixa(x0, x1, y0, y1, z0, z1, PAREDE)

    def passo(t):
        h = ALT * trecho(t, .24 + (x0 + 7) * .007, .40 + (x0 + 7) * .007)
        some(o, h <= z0 + .01); o.scale.z = max(.001, min(z1, h) - z0)
    passos.append(passo)


vidros = []


def frente(y, aberturas, dentro):
    """Parede ao longo de x com portas e janelas: (x0, x1, peitoril, verga, tipo)."""
    x = -7 - E
    for a, b, p, v, tipo in aberturas:
        parede(x, a, y - E, y + E)
        if p:
            parede(a, b, y - E, y + E, 0, p)
        parede(a, b, y - E, y + E, v, ALT)
        n = len(vidros)
        if tipo == 'porta':
            o = caixa(a, b, y - .04, y + .04, .1, v, PORTA)
        else:
            m = material(f'vidro{n}', '#26407a', .12, '#ff9440'); vidros.append((m, a))
            o = caixa(a, b, y - .03, y + .03, p, v, m)
            for k in range(1, 3):
                q = a + (b - a) * k / 3
                c = caixa(q - .035, q + .035, y - .07, y + .07, p, v, METAL)
                passos.append(lambda t, c=c, a=a: some(c, t < .50 + (a + 7) * .006))
        passos.append(lambda t, o=o, a=a: some(o, t < .50 + (a + 7) * .006))
        x = b
    parede(x, 7 + E, y - E, y + E)


frente(-1.5, [(-6.6, -5.9, 1.0, 2.35, 'j'), (-5.6, -4.4, 0, 2.35, 'porta'), (-4.0, -2.7, 1.0, 2.35, 'j'), (-1.9, -1.25, 1.0, 2.35, 'j'), (-1, .2, 0, 2.35, 'porta'),
              (.6, 2.0, 1.0, 2.35, 'j'), (2.7, 3.35, 1.0, 2.35, 'j'), (3.6, 4.8, 0, 2.35, 'porta'), (5.2, 6.6, 1.0, 2.35, 'j')], 1)
parede(-7 - E, 7 + E, 4.5 - E, 4.5 + E)
for x in VAOS[1:3]:
    parede(x - E, x + E, -1.5 + E, 4.5 - E)
for x in (-7, 7):  # laterais com uma janela larga
    parede(x - E, x + E, -1.5 + E, .2); parede(x - E, x + E, 2.8, 4.5 - E)
    parede(x - E, x + E, .2, 2.8, 0, 1.0); parede(x - E, x + E, .2, 2.8, 2.35, ALT)
    m = material(f'lado{x}', '#26407a', .12, '#ff9440'); vidros.append((m, x))
    o = caixa(x - .03, x + .03, .2, 2.8, 1.0, 2.35, m)
    q = caixa(x - .07, x + .07, 1.465, 1.535, 1.0, 2.35, METAL)
    passos.append(lambda t, o=o, q=q, x=x: (some(o, t < .50 + (x + 7) * .006), some(q, t < .50 + (x + 7) * .006)))
viga = caixa(-7.15, 7.15, -3.62, -3.38, 2.9, 3.05, PAREDE)
passos.append(lambda t: (some(viga, t < .40), setattr(viga, 'location', (-7.15 + 7.15 * trecho(t, .40, .50), -3.5, 2.9)), setattr(viga.scale, 'x', max(.01, 14.3 * trecho(t, .40, .50)))))

# ---------- oitões e cobertura: as telhas descem uma a uma ----------
CUME, YC, Y0, Y1, BEIRAL = 4.75, .5, -4.1, 5.1, ALT
for x in (-7, 7):
    m = bpy.data.meshes.new('oitao')
    v = [(x + s, y, z) for s in (-E, E) for y, z in ((-3.5, BEIRAL), (4.5, BEIRAL), (YC, CUME - .12))]
    m.from_pydata(v, [], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)])
    m.materials.append(PAREDE)
    o = bpy.data.objects.new('oitao', m); C.collection.objects.link(o)
    o.location.z = BEIRAL

    def passo(t, o=o, x=x):
        k = trecho(t, .44 + (x + 7) * .003, .54 + (x + 7) * .003)
        some(o, k < .01); o.scale.z = max(.01, k); o.location.z = BEIRAL * (1 - o.scale.z)
    passos.append(passo)

NT = 15
for i in range(NT):
    for lado in (0, 1):
        x0 = -7.6 + 15.2 * i / NT; x1 = x0 + 15.2 / NT + .02
        ya, yb = (Y0, YC) if lado == 0 else (Y1, YC)
        inc = (CUME - BEIRAL) / (YC + 3.5 if lado == 0 else 4.5 - YC)
        za = CUME - inc * abs(YC - ya)
        m = bpy.data.meshes.new('telha'); v, f = [], []
        for k in range(13):  # ondulação da telha metálica
            x, d = x0 + (x1 - x0) * k / 12, .035 * math.sin(k * math.pi / 2)
            for e in (0, .06):
                v += [(x, ya, za + d + e), (x, yb, CUME + d + e)]
        for k in range(12):
            a, b = k * 4, k * 4 + 4
            f += [(a, a + 1, b + 1, b), (a + 2, b + 2, b + 3, a + 3), (a, b, b + 2, a + 2)]
        m.from_pydata(v, [], f); m.materials.append(TELHA)
        o = bpy.data.objects.new('telha', m); C.collection.objects.link(o)

        def passo(t, o=o, i=i, lado=lado):
            a = .52 + i * .0085 + lado * .012
            k = 1 - (1 - lim((t - a) / .075)) ** 3
            some(o, t < a); o.location = (0, (-1 if lado == 0 else 1) * (1 - k) * 1.2, (1 - k) * 4.2)
        passos.append(passo)
cum = caixa(-7.65, 7.65, YC - .16, YC + .16, CUME + .03, CUME + .14, METAL)
passos.append(lambda t: some(cum, t < .72))

# ---------- mastro, árvores e postes ----------
mastro = [caixa(-9.05, -8.95, -4.55, -4.45, 0, 5.6, METAL), caixa(-8.95, -7.75, -4.52, -4.48, 4.75, 5.5, PORTA)]
passos.append(lambda t: (some(mastro[0], t < .58), setattr(mastro[0].scale, 'z', max(.01, 5.6 * trecho(t, .58, .66))), some(mastro[1], t < .66), setattr(mastro[1].scale, 'x', max(.01, 1.2 * trecho(t, .66, .71))), setattr(mastro[1].location, 'x', -8.95 + .6 * trecho(t, .66, .71))))
for i, (x, y, s) in enumerate(((10.4, -1.2, 1.15), (11.6, 2.6, 1.4), (-10.6, 1.4, 1.3), (-9.6, 5.6, 1.1), (6.4, 8.4, 1.3))):
    g = bpy.data.objects.new('arvore', None); C.collection.objects.link(g); g.location = (x, y, 0)
    partes = [caixa(-.09, .09, -.09, .09, 0, 1.6, TRONCO)]
    for dx, dy, dz, r in ((0, 0, 2.3, .95), (.5, .2, 1.95, .62), (-.45, -.25, 2.0, .66), (.05, .4, 2.85, .6)):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=r, location=(dx, dy, dz)); e = bpy.context.object
        e.data.materials.append(FOLHA); e.data.shade_smooth(); partes.append(e)
    for q in partes:
        q.parent = g

    def passo(t, g=g, partes=partes, i=i, s=s):
        k = trecho(t, .56 + i * .02, .68 + i * .02)
        g.scale = (max(.001, s * k),) * 3
        for q in partes:
            some(q, k < .01)
    passos.append(passo)

lampadas, XL = [], (-11.4, -3.8, 3.8, 11.4)
for i, x in enumerate(XL):
    y = -8.1
    pecas = [caixa(x - .07, x + .07, y - .07, y + .07, 0, 6.6, METAL), caixa(x - .75, x + .75, y - .04, y + .04, 6.05, 6.13, METAL), caixa(x - .035, x + .035, y, y + 1.5, 5.3, 5.37, METAL)]
    m = material(f'lamp{i}', '#ffd9b0', .4, '#ffc080')
    pecas.append(caixa(x - .16, x + .16, y + 1.1, y + 1.8, 5.2, 5.3, m))
    d = bpy.data.lights.new('poste', 'SPOT'); d.spot_size, d.spot_blend, d.shadow_soft_size, d.color = math.radians(104), .7, .15, cor('#ffb06a')
    o = bpy.data.objects.new('poste', d); o.location = (x, y + 1.45, 5.12); o.rotation_euler = (math.radians(14), 0, 0); C.collection.objects.link(o)
    lampadas.append((m, d))

    def passo(t, pecas=pecas, i=i):
        k = trecho(t, .60 + i * .02, .70 + i * .02)
        for q in pecas:
            some(q, k < .01)
            if 'z' not in q:
                q['z'], q['h'] = q.location.z, q.scale.z
        pecas[0].scale.z = max(.01, 6.6 * k)
        for q in pecas[1:]:
            q.location.z = q['z'] - 6.6 * (1 - k)
            some(q, k < .3)
    passos.append(passo)
fios = []
XF = (-26.6, -19, *XL, 19, 26.6)
for dx in (-.65, 0, .65):
    for a, b in zip(XF, XF[1:]):
        c = bpy.data.curves.new('fio', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .018
        sp = c.splines.new('POLY'); sp.points.add(12)
        for k in range(13):
            u = k / 12; sp.points[k].co = (a + dx + (b - a) * u, -8.1, 6.2 - 1.5 * u * (1 - u), 1)
        c.materials.append(METAL); o = bpy.data.objects.new('fio', c); C.collection.objects.link(o); fios.append((o, max(a, -12)))
passos.append(lambda t: [some(o, t < .72 + (a + 12) * .0012) for o, a in fios])

# ---------- luz ----------
sol = bpy.data.lights.new('sol', 'SUN'); sol.angle, sol.color = math.radians(9), (.80, .88, 1)
o = bpy.data.objects.new('sol', sol); o.rotation_euler = (math.radians(42), math.radians(8), math.radians(-38)); C.collection.objects.link(o)
mundo = bpy.data.worlds.new('mundo'); C.world = mundo; mundo.use_nodes = True
fundo = mundo.node_tree.nodes['Background']; fundo.inputs['Color'].default_value = (.55, .68, 1, 1)
sala = []
for x in (-4.7, 0, 4.7):
    d = bpy.data.lights.new('sala', 'POINT'); d.color, d.shadow_soft_size = cor('#ffb877'), .3
    q = bpy.data.objects.new('sala', d); q.location = (x, -2.5, 2.7); C.collection.objects.link(q); sala.append((d, x))


def luzes(t):
    noite = trecho(t, .66, .84)
    sol.energy = 2.1 * (1 - noite) + .42 * noite
    fundo.inputs['Strength'].default_value = .42 * (1 - noite) + .20 * noite
    for i, (m, d) in enumerate(lampadas):  # acendem da esquerda para a direita, como na abertura do site
        k = trecho(t, .79 + i * .022, .82 + i * .022); d.energy = 2600 * k; brilho(m, 9 * k)
    for m, x in vidros:
        brilho(m, 1.9 * trecho(t, .87 + (x + 7) * .004, .90 + (x + 7) * .004))
    for d, x in sala:
        d.energy = 70 * trecho(t, .87 + (x + 7) * .004, .90 + (x + 7) * .004)


passos.append(luzes)

# ---------- câmera: de cima, como na planta, até a altura de quem olha a obra ----------
cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); C.collection.objects.link(cam); C.camera = cam
cd.sensor_fit = 'HORIZONTAL'
em_pe = op.vista == 'p'
LARG, ALTU = (720, 900) if em_pe else (1280, 720)
cd.lens = 58 if em_pe else 40
cd.shift_x = 0 if em_pe else -.13  # no computador o texto fica à esquerda
cd.shift_y = 0


def camera(t):
    k = trecho(t, .17, .74)
    el, az = math.radians(89.5 - (62 if em_pe else 71) * k), math.radians(-27 * k + 5 * trecho(t, .72, 1.15))
    dist = (33 if em_pe else 27 + 5 * k) - 1.5 * trecho(t, .74, 1.1)
    alvo = Vector((0, .3 - .9 * k, 1.9 * k))
    cam.location = alvo + dist * Vector((math.cos(el) * math.sin(az), -math.cos(el) * math.cos(az), math.sin(el)))
    cam.rotation_euler = (alvo - cam.location).to_track_quat('-Z', 'Y').to_euler()


passos.append(camera)

r = C.render
r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = LARG, ALTU, 100
r.image_settings.file_format = 'PNG'; r.use_persistent_data = True
c = C.cycles
c.samples = op.amostras; c.use_denoising = True; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'FAST'
c.use_adaptive_sampling = True; c.adaptive_threshold = .06; c.max_bounces = 3; c.sample_clamp_indirect = 3
C.view_settings.view_transform = 'AgX'; C.view_settings.look = 'AgX - Medium High Contrast'

os.makedirs(op.pasta, exist_ok=True)
for q in ([int(x) for x in op.so.split(',')] if op.so else range(op.quadros)):
    destino = os.path.join(op.pasta, f'{op.vista}-{q:02d}.png')
    if os.path.exists(destino):
        continue
    for p in passos:
        p(q / (op.quadros - 1))
    r.filepath = destino
    bpy.ops.render.render(write_still=True)
