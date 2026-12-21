"""Fabrique la version « tout-en-un » du jeu : un seul index.html (CSS et scripts intégrés).

Utilisation :   python outils/assembler.py
Résultat    :   a-publier/index.html  (+ logo.svg)  -> c'est ce dossier qu'on envoie sur GitHub Pages.

Les sources restent dans js-html/ (index.html, style.css, js/). Rien ici n'est nécessaire pour jouer :
le jeu marche aussi en ouvrant js-html/index.html directement.
"""
import os, re, shutil, sys

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, "..", "js-html")
OUT = os.path.join(ICI, "..", "a-publier")

def lire(chemin):
    with open(os.path.join(SRC, chemin), encoding="utf-8") as f:
        return f.read()

html = lire("index.html")
css = lire("style.css")
assert "</style" not in css.lower(), "style.css contient </style"
lien = '<link rel="stylesheet" href="style.css">'
assert html.count(lien) == 1, "balise <link> de style.css introuvable"
html = html.replace(lien, "<style>" + css + "</style>")

scripts = re.findall(r'<script src="(js/[^"]+)"></script>', html)
assert scripts, "aucun <script src> trouvé"
for s in scripts:
    code = lire(s)
    assert "</script" not in code.lower(), s + " contient </script"
    html = html.replace('<script src="%s"></script>' % s, "<script>\n" + code + "</script>", 1)
assert 'src="js/' not in html and 'href="style.css"' not in html

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
    f.write(html)
shutil.copyfile(os.path.join(SRC, "logo.svg"), os.path.join(OUT, "logo.svg"))
print("OK : %s (%d Ko, %d scripts intégrés)" % (os.path.normpath(os.path.join(OUT, "index.html")), len(html.encode("utf-8")) // 1024, len(scripts)))
