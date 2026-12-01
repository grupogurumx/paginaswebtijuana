"""Recorta el fondo de la foto del hero y le da la luz roja y azul del sitio.

Uso (desde la carpeta rafaelhache/):
    python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]"
    .venv/bin/python fonte/recortar.py fonte/rafael-oficina.jpg 560 0 1254 1254

Los cuatro números son el recorte (izquierda, arriba, derecha, abajo) en píxeles,
para dejar solo a la persona. El resultado queda en public/img/rafael-hero.png.
Si tu foto ya viene recortada (PNG con fondo transparente), omite los números.
"""
import sys
from PIL import Image, ImageChops, ImageFilter, ImageEnhance
from rembg import remove, new_session

src = sys.argv[1]
box = tuple(int(v) for v in sys.argv[2:6]) if len(sys.argv) >= 6 else None

im = Image.open(src).convert("RGB")
if box:
    im = im.crop(box)

cut = remove(im, session=new_session("isnet-general-use"), post_process_mask=True).convert("RGBA")
r, g, b, a = cut.split()
rgb = Image.merge("RGB", (r, g, b))

# Luz de escena: un poco más oscuro y contrastado, rojo desde la izquierda, azul desde la derecha.
rgb = ImageEnhance.Contrast(ImageEnhance.Brightness(rgb).enhance(0.86)).enhance(1.12)
w, h = rgb.size
grad = Image.linear_gradient("L").rotate(90).resize((w, h))  # 255 a la izquierda -> 0 a la derecha
red = Image.new("RGB", (w, h), (232, 38, 28))
blue = Image.new("RGB", (w, h), (62, 120, 255))
lum = rgb.convert("L")
edge_l = ImageChops.multiply(grad.point(lambda v: int((v / 255) ** 2.2 * 255)), lum)
edge_r = ImageChops.multiply(ImageChops.invert(grad).point(lambda v: int((v / 255) ** 2.6 * 255)), lum)
rgb = Image.composite(ImageChops.screen(rgb, red), rgb, edge_l.point(lambda v: int(v * 0.55)))
rgb = Image.composite(ImageChops.screen(rgb, blue), rgb, edge_r.point(lambda v: int(v * 0.45)))

# Se pierde en el negro abajo.
fade = Image.linear_gradient("L").resize((w, h))  # 0 arriba -> 255 abajo
fade = fade.point(lambda v: 255 if v < 150 else max(0, int(255 - (v - 150) * 255 / 105)))
a = ImageChops.multiply(a.filter(ImageFilter.GaussianBlur(0.6)), fade)

out = Image.merge("RGBA", (*rgb.split(), a))
out.thumbnail((1100, 1100), Image.LANCZOS)
out.save("public/img/rafael-hero.png", optimize=True)
print("listo:", out.size)
