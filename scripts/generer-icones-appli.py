# scripts/generer-icones-appli.py : fabrique les images d'identité de l'appli
# (icône, icône adaptative Android, image de l'écran de lancement) à partir du
# buste « neutre » de Gwen (réponse de Manu à Q7 : visage de Gwen recadré).
#
# Pourquoi un script plutôt que des images retouchées à la main ? Pour pouvoir les
# refaire à l'identique (ou après un changement de palette) sans rouvrir le sprite,
# et pour que les couleurs viennent de la charte : elles sont LUES dans
# src/theme/colors.ts, jamais recopiées ici (règle 5 de CLAUDE.md).
#
# Outil de développement ponctuel, pas une partie de l'appli : il demande Python 3.10
# ou plus récent (écriture `str | None`) avec Pillow (`pip install pillow`). Lancer depuis la racine du projet :
#     python scripts/generer-icones-appli.py
# Les images produites vont dans assets/app/ ; assets/gwen/ n'est jamais modifié.

import re
from pathlib import Path

from PIL import Image, ImageDraw

RACINE = Path(__file__).resolve().parent.parent
SPRITE = RACINE / "assets" / "gwen" / "buste" / "gwen_neutre_normal.png"
SORTIE = RACINE / "assets" / "app"
FICHIER_COULEURS = RACINE / "src" / "theme" / "colors.ts"

# Cadre carré autour du visage dans le buste (400 x 420 px) : (gauche, haut, droite, bas).
# Choisi en regardant le sprite une seule fois (autorisation Q7) : visage centré,
# avec le haut de la queue de cheval et le col de la veste pour qu'on la reconnaisse
# même en tout petit sur l'écran d'accueil du téléphone.
CADRE_VISAGE = (100, 15, 310, 225)

# Taille de travail des images (Expo attend des icônes carrées de 1024 px).
TAILLE = 1024
# Épaisseur de l'anneau cyan, en proportion du diamètre du médaillon :
# assez fine pour rester « discrète » (cahier des charges), assez épaisse pour
# survivre à la réduction en icône de 48 px.
EPAISSEUR_ANNEAU = 0.025
# Sur-échantillonnage pour lisser le bord du cercle (Pillow ne lisse pas ses tracés).
LISSAGE = 4


def lire_couleur(cle: str) -> str:
    """Lit un code couleur dans src/theme/colors.ts.

    Reçoit : le nom de la clé (par exemple « nuit » ou « vif »).
    Renvoie : le code hexadécimal trouvé (par exemple « #071226 »).
    Lève une erreur si la clé n'existe plus : mieux vaut un échec bruyant qu'une
    icône à la mauvaise couleur.
    """
    texte = FICHIER_COULEURS.read_text(encoding="utf-8")
    trouve = re.search(rf"\b{cle}:\s*'(#[0-9A-Fa-f]{{6}})'", texte)
    if not trouve:
        raise SystemExit(f"Couleur « {cle} » introuvable dans {FICHIER_COULEURS}")
    return trouve.group(1)


def medaillon(diametre: int, fond: str | None, anneau: str) -> Image.Image:
    """Fabrique le visage de Gwen dans un médaillon rond bordé de cyan.

    Pourquoi un médaillon ? Le recadrage coupe net les cheveux et les épaules ;
    un cercle rend cette coupe propre, rappelle les panneaux holographiques bordés
    de cyan de la maquette, et reste cohérent avec les icônes rondes d'Android.

    Reçoit : le diamètre en pixels, la couleur de fond derrière Gwen (None pour
    garder la transparence du sprite) et la couleur de l'anneau.
    Renvoie : une image RGBA carrée, transparente hors du cercle.
    """
    grand = diametre * LISSAGE
    visage = Image.open(SPRITE).convert("RGBA").crop(CADRE_VISAGE)
    # LANCZOS : le meilleur agrandissement disponible ; le sprite fait 210 px de
    # visage, l'image sera donc un peu douce en très grand, invisible en icône.
    visage = visage.resize((grand, grand), Image.LANCZOS)

    contenu = Image.new("RGBA", (grand, grand), fond or (0, 0, 0, 0))
    contenu.alpha_composite(visage)

    masque = Image.new("L", (grand, grand), 0)
    ImageDraw.Draw(masque).ellipse((0, 0, grand - 1, grand - 1), fill=255)
    rond = Image.new("RGBA", (grand, grand), (0, 0, 0, 0))
    rond.paste(contenu, (0, 0), masque)

    epaisseur = max(1, round(grand * EPAISSEUR_ANNEAU))
    ImageDraw.Draw(rond).ellipse(
        (0, 0, grand - 1, grand - 1), outline=anneau, width=epaisseur
    )
    return rond.resize((diametre, diametre), Image.LANCZOS)


def poser(medaille: Image.Image, fond: str | None) -> Image.Image:
    """Centre un médaillon sur une toile carrée de TAILLE pixels.

    Reçoit : le médaillon et la couleur de la toile (None pour transparente).
    Renvoie : l'image finale, prête à enregistrer.
    """
    toile = Image.new("RGBA", (TAILLE, TAILLE), fond or (0, 0, 0, 0))
    decalage = (TAILLE - medaille.width) // 2
    toile.alpha_composite(medaille, (decalage, decalage))
    return toile


def principal() -> None:
    """Produit les trois images dans assets/app/.

    Ne reçoit rien, ne renvoie rien : écrit les fichiers et les liste.
    """
    nuit = lire_couleur("nuit")
    cyan = lire_couleur("vif")
    SORTIE.mkdir(exist_ok=True)

    # Icône classique (utilisée par Expo et par les vieux Android) : carré bleu nuit,
    # médaillon presque plein cadre pour que le visage soit lisible en tout petit.
    icone = poser(medaillon(900, nuit, cyan), nuit).convert("RGB")
    icone.save(SORTIE / "icon.png")

    # Icône adaptative Android : seul le premier plan est une image, le fond est la
    # couleur nuit déclarée dans app.config.ts. Android découpe l'icône en rond,
    # en carré arrondi, etc., et ne garantit que le cercle central de 66/108 de la
    # largeur (≈ 626 px sur 1024) : le médaillon de 600 px y tient en entier.
    poser(medaillon(600, nuit, cyan), None).save(SORTIE / "adaptive-icon.png")

    # Écran de lancement : le même médaillon sur fond transparent ; la couleur de
    # fond nuit est donnée à expo-splash-screen dans app.config.ts.
    poser(medaillon(TAILLE, nuit, cyan), None).save(SORTIE / "splash.png")

    for nom in ("icon.png", "adaptive-icon.png", "splash.png"):
        print(f"écrit : assets/app/{nom}")


if __name__ == "__main__":
    principal()
