# Empire des Pigeons (v7.6)

Un clicker drôle : jette des baguettes, nourris des pigeons parisiens, achète une mamie, un touriste, la Tour Eiffel.

Le même jeu dans plusieurs langages, un dossier par langage. La version est dans le nom du zip (v1, v2...) et le code de chaque dossier est mis à jour à chaque fois.

| Dossier | Comment lancer |
|---|---|
| `js-html/lancer.py` | **Recommandé** : double-clique (ou `python lancer.py`), le jeu s'ouvre sur `http://localhost:8765` et ta partie est gardée par le navigateur. Rouvre-le toujours avec ce lanceur. |
| `js-html/index.html` | Ouvrable directement (double-clic) : il charge `style.css` et les fichiers du dossier `js/`, qui doivent rester à côté de lui. Le navigateur peut oublier la partie (utilise alors « Sauvegarder dans un fichier »). |
| `python/pigeons.py` | `python pigeons.py` (tkinter est inclus avec Python). |
| `c/pigeons.c` | `gcc pigeons.c -o pigeons -lm` puis `./pigeons`. |

Sauvegarde : le JS garde ta partie dans le navigateur et propose aussi « Sauvegarder dans un fichier » / « Charger une sauvegarde » (utile si le navigateur oublie tout à la fermeture). Le Python écrit `.empire-des-pigeons.json` dans ton dossier personnel.

Progression hors ligne (JS et Python) : quand tu fermes puis rouvres le jeu, les pigeons ont continué à travailler (24 h maximum). La version C n'a pas de sauvegarde.

Les améliorations et les phrases drôles se trouvent en haut de chaque fichier (`UPS`/`ups` et `MSGS`/`msgs`).

## Nouveautés de la v5
- 3 nouvelles améliorations (Pigeon influenceur, Mairie capturée, Pigeon sur la Lune), dans les 3 langages.
- 9 succès à débloquer (JS et Python).
- Un chat rôde toutes les 45 à 90 s : clique dessus en 6 s pour gagner une minute de production, sinon il te mange 3 % de tes miettes (JS et Python).
- Sons avec bouton 🔊/🔇 (JS uniquement).
- C : tape un numéro (1 à 10) pour acheter.

## Nouveautés de la v6
- Un succès débloqué affiche une bannière en haut de l'écran (nom + description, 4,5 s), avec file d'attente si plusieurs d'un coup (JS). Python : message plus long (6 s).

## Nouveautés de la v6.1
- Nouveau design (crépuscule parisien, dégradés irisés) et deux pages dans `js-html/index.html` : **Clicker** et **Succès** (menu en haut).
- 53 succès répartis en 6 catégories (Clics, Miettes, Production, Boutique, Chats, Secrets), avec barres de progression et secrets cachés.
- Les anciens succès restent débloqués. Python et C inchangés (hors numéro de version).
- Prochaines versions : v6.2, v6.3...

## Nouveautés de la v6.2
- Suppression de la rangée d'oiseaux affichée sous la baguette (JS, Python, C).

## Nouveautés de la v6.3 (version navigateur)
- Menu déroulant à gauche (bouton ☰) : pages **Clicker**, **Améliorations**, **Renaissance**, **Succès**. Boutons Sauvegarder / Charger / Reset en haut à droite.
- **Paliers** : à 10, 25, 50 et 100 exemplaires d'un élément, un palier double sa production (jusqu'à ×16).
- **Renaissance** : dès 10 M de miettes dans une partie, recommence à zéro pour des plumes dorées (+3 % de production et de clics chacune) et achète 5 bonus permanents.
- **Pigeon doré** : événement rare (frénésie ×7 pendant 30 s ou gros paquet de miettes).
- 13 nouveaux succès (Paliers, Renaissance, Événements), soit 66 au total.
- Python et C inchangés.

## Nouveautés de la v6.4 (version navigateur)
- Renaissance en **6 ères** de plus en plus difficiles (objectif ×8 à chaque ère : 10 M, 80 M, 640 M...). La page « Renaissance » explique les règles et détaille chaque ère.
- Chaque ère débloque : un multiplicateur de production (×1,5 / ×2 / ×3 / ×5 / ×8 / ×12), des multiplicateurs de clics, **8 nouveaux objets** (du Colombier au Multivers), **4 nouveaux événements** (Touriste généreux, Livraison de pain, Soldes, Comète) et de nouveaux bonus permanents (Aimant à événements, Garde-manger, Paliers héréditaires, Pigeon concierge, Ères parallèles).
- 5 nouveaux succès d'événements/renaissance, plus ceux des nouveaux objets. Python et C inchangés.

## v6.5 : économie beaucoup plus lente (version navigateur)
- Les objets rapportent bien moins : le temps de remboursement d'un objet passe de 30-115 s à 2,5 min pour le premier et plusieurs heures pour les derniers. Les clics ajoutent 0,2 miette par paire de gants (+1 % de la production par clic).
- Paliers plus chers, multiplicateurs d'ère réduits (×1,25 / ×1,5 / ×2 / ×3 / ×4 / ×6).
- Objectifs de renaissance : 10 M, 800 M, 64 Md, 5,12 Bn... (×80 à chaque ère). Estimation avec un jeu optimal : ère 1 ≈ 3 h, puis 10 h, 25 h, 55 h, 100 h, 290 h.
- Événements moins fréquents et moins généreux (frénésie ×5 pendant 20 s, chat +30 s de production...). Hors ligne : 50 % (75 % avec « Heures sup' »).
- Conversion automatique des anciennes sauvegardes : miettes, objets et paliers repartent à zéro ; succès, plumes, renaissances et bonus sont conservés.
- 8 nouveaux succès de fin de partie.

## Nouveautés de la v6.6 (version navigateur)
- Section **Guide** dans le menu, 5 pages expliquées simplement : Bien démarrer, Objets et paliers, Événements, Multiplicateurs, Ères et renaissances. Les tableaux se mettent à jour avec ta partie.
- Le message « Ouvert comme simple fichier » est supprimé (les conseils de sauvegarde sont dans « Bien démarrer »).

## Nouveautés de la v6.7 (version navigateur)
- **Logo** (pigeon sur fond dégradé) : icône d'onglet, en-tête du jeu et fichier `js-html/logo.svg`.
- **Récompenses de succès** : chaque succès donne un paquet de miettes (60 s de production) et +0,5 % de production pour toujours ; les secrets donnent aussi 1 plume dorée.
- **Animations** à l'achat d'un objet, d'un palier ou d'un bonus (rebond, « +1 » flottant, étincelles), à la capture d'un événement, à un succès et à une renaissance.
- Économie un peu plus généreuse : production des objets ×1,3, objectifs de renaissance ×64 par ère (au lieu de ×80). Les sauvegardes sont conservées.

## Nouveautés de la v6.8 (mise à jour graphique, version navigateur)
- Fond vivant : halos de couleur qui dérivent lentement, particules qui flottent, étoiles filantes à partir de l'ère 3.
- **Chaque ère a sa palette et son ambiance** (couleurs de l'interface, fond, halo de la baguette).
- Clics : rebond de la baguette, anneau lumineux, éclats de couleur, aura qui s'intensifie, nombres flottants en dégradé.
- Achats : reflet qui balaie la carte, anneau qui s'étend, éclats de couleur.
- Transitions entre pages, reflet animé sur le score, boutons plus réactifs. Tout est désactivé si le système demande moins d'animations.

## Nouveautés de la v6.9 : mode Noël (version navigateur)
- Bouton **🎄 Noël** en haut à droite : flocons qui tombent, sapins enneigés avec guirlandes au bas de l'écran, guirlande lumineuse sous la barre du haut, palette rouge/vert/or, bonnet de Père Noël sur le logo.
- S'active automatiquement du 1er décembre au 6 janvier ; désactivable à tout moment (réglage mémorisé).
- Événement **Père Noël** 🎅 (cadeau de miettes) et 4 succès de Noël (99 succès au total).

## v6.10 : corrections de bugs (version navigateur)
- La page Succès ne clignote plus toutes les 1,5 s.
- Mise en veille de l'ordinateur : la production pendant la veille suit maintenant les règles hors ligne (50 %, 24 h max) au lieu d'être créditée à 100 %.
- Sons : le contexte audio est créé après le premier clic/touche (avant, il pouvait rester muet).
- Très grands nombres lisibles : Brd (1e15), Tn (1e18), Trd (1e21), Qd (1e24), puis notation « e ».
- « Chat apprivoisé » ne déclenche plus le succès « Chat affamé » ; un chat ne vole plus rien si tu n'es pas sur la page Clicker.
- Sauvegarde corrompue : valeurs invalides remises à zéro au lieu de bloquer le jeu.
- Le fond étoilé ne consomme plus de ressources en mode Noël. Numéro de version affiché en bas du menu.

## v6.11 : lisibilité des textes (version navigateur)
- Mode Noël : cartes, ères, succès et zone de la baguette passent sur un fond vert foncé quasi opaque et flouté, texte plus clair, ombre portée sur les titres, sapins atténués, flocons moins marqués.
- Autres thèmes : texte secondaire plus clair, objets grisés moins pâles, cartes un peu plus sombres.
- Python et C inchangés.

## v6.12 : page Options (version navigateur)
- Nouvelle page **⚙️ Options** dans le menu : volume (curseur), couper le son, fond animé, effets, **mode économie** (coupe fond, effets et flous pour les vieux téléphones).
- Réglages gardés dans la sauvegarde (anciennes sauvegardes : tout reste activé, volume 100 %). Pas de migration nécessaire.
- Le nettoyage de la sauvegarde est factorisé (`clean()`) et appliqué aussi à « Charger une sauvegarde ».
- Python et C inchangés.

## v6.13 : page Statistiques (version navigateur)
- Nouvelle page **📊 Statistiques** dans le menu : partie en cours, production, totaux depuis le début (miettes, clics, temps de jeu, plus longue absence, succès), renaissances et événements.
- Nouveau champ de sauvegarde `played` (temps de jeu, compté quand l'onglet est visible, à partir de la v6.13). Pas de migration : les anciennes sauvegardes démarrent à 0.
- Python et C inchangés.

## v6.14 : bannières de succès groupées (version navigateur)
- Quand plusieurs succès se débloquent en même temps (ou pendant qu'une bannière est affichée), une **seule bannière** les regroupe : nombre, noms (4 maximum, puis « +N autres ») et récompenses cumulées. Avant, elles défilaient une par une (jusqu'à plusieurs dizaines de secondes).
- Un succès seul garde la bannière habituelle. Pas de changement de sauvegarde.
- Les raccourcis clavier prévus au plan sont abandonnés. Python et C inchangés.

## v6.15 : fenêtre de retour (version navigateur)
- Quand tu rouvres le jeu après **2 minutes ou plus**, une vraie fenêtre résume l'absence : durée, miettes ramassées, taux hors ligne (50 % / 75 %) et plafond (24 h / 72 h). Bouton « Merci les pigeons », ou Échap, ou clic à côté. Même fenêtre au réveil d'un onglet ou d'un ordinateur en veille.
- Elle suit le fond choisi : palette de l'ère en cours, icône et sous-titre propres à chaque ère, et habillage spécial en mode Noël (🎅, liseré rouge/vert/doré).
- En dessous de 2 minutes, la petite ligne sous la baguette reste.
- Les bannières de succès attendent que la fenêtre soit fermée.
- Python et C inchangés.

## v6.16 : optimisation téléphone + guirlandes vivantes (version navigateur)
- **Succès** : catégories repliables (fermées par défaut sur téléphone, ouvertes sur ordinateur), bouton « Tout déplier / Tout replier », cartes plus compactes. La page passait de ~12 000 px de haut à quelques écrans. La page n'est plus reconstruite toutes les 1,5 s si rien n'a changé.
- **Mini-barre de score** sur téléphone : quand le score sort de l'écran (en défilant dans la boutique), une pastille « score + production » reste en haut ; un tap te ramène à la baguette.
- **Interface** : en-tête allégé (le titre devient invisible, le logo reste), boutons plus gros au doigt (44 px), boutique, cartes, tableaux, bannières et arène compacts, grilles qui ne dépassent plus sur écran de 320 px, défilement bloqué derrière le menu, pas de « tirer pour rafraîchir » ni de menu contextuel sur la baguette.
- **Performance** : écritures dans la page seulement quand une valeur change (environ 4 fois moins de mises à jour DOM à vide), plus de rendu quand l'onglet est caché, chat et pigeons dorés animés par `transform`, fond plus léger sur téléphone (2 halos, flou réduit, moins de particules et de flocons, 30 ampoules), flous de Noël retirés sur téléphone, nombre d'éclats de clic plafonné.
- **Guirlandes** : les boules des sapins bougent de trois façons (scintillement, balancement, pulsation) et le fil de lumières change de motif toutes les 12 s (scintillement, chenillard, clignotement alterné, balancement). Tout est lié à « Fond animé » (coupé en mode économie ou si le système demande moins d'animations). Correction au passage : les boules se décalaient pendant leur animation.
- Python et C inchangés.

## v6.17 : correctifs de la recherche de bugs (version navigateur + chargement Python)
**Sécurité de la sauvegarde**
- **Un seul onglet écrit** : si le jeu est ouvert dans un deuxième onglet, l'ancien se met en pause avec le message « Jeu ouvert ailleurs » et un bouton « Jouer ici ». Avant, chaque onglet écrasait la progression de l'autre.
- **Sauvegarde illisible** : le texte abîmé est conservé tel quel dans `empire-pigeons-v1-corrompue` (avant, il était remplacé par une partie vierge) et un message l'indique.
- **Nettoyage complet** à chaque chargement et à « Charger une sauvegarde » : chaque valeur est vérifiée (nombres finis et positifs, quantités et paliers bornés, seuls les objets, bonus et succès connus sont gardés, clés dangereuses comme `__proto__` ignorées). Fini le score « NaN » sur fichier abîmé.
- **Stockage bloqué** par le navigateur : le bon avertissement s'affiche (avant : « Nouvelle économie… remise à zéro »).
**Jeu**
- **Succès de production** et leur récompense : calculés sans la frénésie ×5 (avant, un pigeon doré débloquait trop tôt des succès à bonus permanent).
- **Mode Noël vraiment automatique** (1er déc. → 6 janv.) : il ne reste plus activé toute l'année. Le bouton 🎄 garde ton choix pour la saison en cours ; hors saison, activer Noël reste possible.
- **Reset** garde les réglages (volume, son, effets, économie, Noël). Le bouton 🔊/🔇 est toujours juste après un Reset ou un import.
- Succès « Tout au maximum » : le texte dit maintenant « 40 paliers (il y en a 72 en tout) ».
**Accessibilité et performance**
- Page Succès : le focus clavier reste sur la catégorie après l'avoir ouverte ou fermée.
- Renaissance et Guide ne se reconstruisent plus 4 fois par seconde (seulement quand le contenu change).
- Le ciel animé s'arrête vraiment en mode économie ou fond coupé, et couper/rallumer le fond n'accélère plus la neige.
- Affichage : une absence absurde donne « plus de 30 jours », `NaN` n'apparaît plus dans les durées, et 999,96 s'affiche « 1 k ».
**Python** : le chargement de sauvegarde ne plante plus sur un fichier de mauvais type (`[]`, `null`, `owned` en liste…) ; le fichier illisible est renommé `.corrompue`. Le reste du jeu Python est inchangé. C inchangé.

## v6.18 : achat en lot (version navigateur)
- Boutique : sélecteur **×1 / ×10 / ×100 / Max** au-dessus des objets. Le prix affiché est le total du lot (chaque exemplaire garde son +15 %, soldes comprises) ; « Max » achète autant d'exemplaires que tu peux. Un lot trop cher reste grisé avec son prix.
- Nouveau champ de sauvegarde `buy` (gardé aussi par Reset). Pas de migration.
- Python et C inchangés.

## v6.19 : fil d'actualités (version navigateur)
- Une ligne de **titres de journal** 📰 sous le score, qui change toutes les 15 s (fondu). 38 blagues : des générales, et d'autres qui n'apparaissent que si tu possèdes l'objet concerné (mamies, tour Eiffel, trader, satellite…), après une renaissance, pendant Noël, après un pigeon doré ou un chat gourmand, ou la nuit.
- Pas de répétition d'affilée, rien d'écrit dans la sauvegarde, en pause quand l'onglet est caché ou hors de la page Clicker.
- Python et C inchangés.

## v6.20 : infos par objet (version navigateur)
- Chaque carte de la boutique affiche une ligne d'infos : production totale de l'objet (miettes/s) et sa **part du total**, gain d'**un exemplaire de plus**, et **temps de remboursement** (prix actuel ÷ gain, soldes comprises). Un objet pas encore acheté montre ce qu'il rapporterait.
- Gants de boulanger : bonus par clic et par paire (palier, plumes, ère et Baguette XXL compris).
- Les valeurs ignorent la frénésie ×5 pour rester stables. Rien dans la sauvegarde. Python et C inchangés.

## v6.21 : barre de renaissance (version navigateur)
- Sur la page Clicker, sous le fil d'actualités : une **barre de progression** vers la prochaine renaissance (« Renaissance 2 : 3 M / 640 M (1 %) »). Quand tu peux renaître, elle devient dorée et annonce les plumes gagnées ; un clic ouvre la page Renaissance.
- Rien dans la sauvegarde. Python et C inchangés.

## v6.22 : pigeons visibles dans l'arène (version navigateur)
- Des **pigeons** (le pigeon du logo, en SVG) se posent autour de la baguette : de 0 à 18 selon le nombre d'objets possédés (10 maximum sur téléphone). Ils bougent doucement, **picorent à chaque clic**, et **s'envolent quand un chat passe** (ils reviennent ensuite). Avec « Chat apprivoisé », ils restent calmes.
- Liés aux options existantes : l'idle suit « Fond animé », le picorage suit « Effets », tout s'arrête en mode économie ou si le système demande moins d'animations.
- Rien dans la sauvegarde. Python et C inchangés.

## v6.23 : plus de sons (version navigateur)
- **Timbre d'achat par ère** : chaque ère a sa note et son timbre ; à partir de l'ère 3 puis de l'ère 5, l'achat ajoute une ou deux notes d'harmonie.
- **Arpège à la renaissance** (6 notes montantes) à la place du carillon.
- **Roucoulements** synthétisés, toutes les 25 à 60 s, seulement si tu as des pigeons à l'écran et que l'onglet est visible.
- **Deux curseurs** dans Options : « Effets sonores » (l'ancien volume) et « Ambiance » (roucoulements, 50 % par défaut). Le bouton muet coupe les deux.
- Nouveau champ de sauvegarde `vamb` (gardé aussi par Reset). Pas de migration : les anciennes sauvegardes démarrent à 50 %.
- Python et C inchangés.

## v6.24 : skins de baguette (version navigateur)
- Nouvelle carte **Baguette** dans la page Options : 10 skins (baguette, croissant, pain de mie, bretzel, bagel, baguette dorée, de cristal, arc-en-ciel, sablé de Noël, couronne impériale). Chaque skin change la baguette et la couleur de son halo.
- Chaque skin se débloque avec un succès **déjà existant** (aucun succès ajouté) ; la bannière du succès annonce le skin gagné. Les skins verrouillés indiquent le succès à obtenir (le dernier reste secret).
- Nouveau champ de sauvegarde `skin` (réinitialisé par Reset, qui efface aussi les succès). Pas de migration.
- Python et C inchangés.

## v6.25 : nouveaux événements (version navigateur)
- **4 nouveaux événements** : ✉️ **Pigeon voyageur** (colis : +45 s de production, ou +2 min dans 30 % des cas), 🍞 **Pluie de miettes** (mini-jeu : 5 miettes à attraper en 5 s, +15 s de production chacune et +45 s si tu les as toutes), 🚇 **Grève du métro** (dès la renaissance 1) et 🌧️ **Averse** (dès la renaissance 2).
- **Les deux derniers sont des malus légers** : un clic les désamorce (+20 s de production) ; ignorés, ils ralentissent la production de 25 % pendant 30 s / 30 % pendant 20 s. Ils ne se déclenchent que si tu es sur la page Clicker, et le Pigeon concierge les désamorce. Un petit bandeau 🐌 indique le ralentissement en cours.
- **Équilibrage** : les anciens événements (touriste, livraison, soldes, comète, Père Noël) comptent double dans le tirage pour garder leur fréquence ; l'intervalle passe de 2 min 30–5 min à **2 min–4 min**. Les nouveaux événements de départ (voyageur, pluie de miettes) ne comptent pas pour les succès « événement de renaissance ».
- Page Guide (Événements, Multiplicateurs) et feuille de route mises à jour. Rien dans la sauvegarde, aucune migration. Python et C inchangés.

## v6.26 : Bestiaire (version navigateur)
- Nouvelle page **🐦 Bestiaire** dans le menu : 14 espèces de pigeons à découvrir (biset, ramier, colombin, tourterelle, voyageur, glouton, doré, gréviste, trempé, trader, astronaute, de Noël, fantôme, impérial). Chacune a sa teinte ; les espèces non trouvées restent en silhouette avec un indice.
- Certaines se découvrent en jouant (clics, miettes, objets, chats, pigeons dorés, Père Noël, la nuit, succès), d'autres en attrapant les nouveaux événements (voyageur, pluie de miettes complète, grève désamorcée, éclaircie).
- **Pure collection, aucune récompense** : l'équilibrage ne change pas. Une ligne en plus dans Statistiques et une carte dans le Guide.
- Nouveau champ de sauvegarde `bestiary` (nettoyé au chargement ; Reset l'efface avec les succès). Pas de migration : les espèces déjà « méritées » sont découvertes dès l'ouverture.
- Python et C inchangés.

## v6.27 : défis de renaissance (version navigateur)
- Nouvelle section **Défis de renaissance** sur la page Renaissance : choisis un défi, et à ta prochaine renaissance ta nouvelle partie se joue avec une contrainte. 4 défis : 🧤 **Sans gants**, 🚫 **Sans paliers**, 🙌 **Mains dans les poches** (les clics ne rapportent rien), 📦 **Minimaliste** (50 exemplaires maximum de chaque objet).
- Atteins l'objectif de renaissance en respectant la contrainte : **+2 plumes dorées la première fois** pour chaque défi (8 plumes au total, une seule fois). Refaire un défi réussi ne rapporte rien. On peut **abandonner** à tout moment (confirmation par double clic), sans rien perdre.
- Le défi en cours s'affiche sous le score ; les achats interdits sont grisés (🚫). Ligne « Défis réussis » dans Statistiques, carte dans le Guide.
- Équilibrage : aucun changement des formules existantes. Les défis ne rapportent que ces 8 plumes uniques (+24 % de production au total).
- Nouveaux champs de sauvegarde `chal`, `chalNext`, `chalDone` (nettoyés au chargement ; Reset les efface). Pas de migration.
- Python et C inchangés.

## v6.28 : Ascension et étoiles (version navigateur)
- **Second prestige facultatif**, à partir de la renaissance 6 (le Multivers) : l'**Ascension** (page Renaissance). Elle donne des **étoiles ⭐** : racine carrée de tes plumes, 3 étoiles minimum (donc au moins 9 plumes). Exemples : 36 plumes → 6 ⭐, 100 plumes → 10 ⭐.
- Chaque étoile donne **+50 % de production et de clics pour toujours** (6 ⭐ = ×4, 10 ⭐ = ×6). Les étoiles se cumulent d'une ascension à l'autre.
- **Tu perds** : renaissances, plumes, bonus permanents, miettes, objets, paliers, défi en cours. **Tu gardes** : succès, bestiaire, skins, défis réussis, étoiles, statistiques.
- Rien ne se déclenche tout seul : le bouton « S'élever » demande une confirmation (double clic). Tant que tu n'es pas à la renaissance 6, la section est visible mais verrouillée.
- Équilibrage : aucune formule existante ne change ; les étoiles ajoutent un seul multiplicateur (visible dans le Guide « Multiplicateurs »). Lignes « Étoiles » et « Ascensions » dans Statistiques, carte dans le Guide, une blague en plus dans le fil d'actualités.
- Nouveaux champs de sauvegarde `stars` et `asc` (nettoyés au chargement ; Reset les efface). Pas de migration : les parties existantes démarrent à 0 étoile.
- Python et C inchangés.

## v7.0 : version anglaise (version navigateur)
- **Bouton 🌐 EN / FR** en haut à droite (et dans Options, carte « Langue ») : il traduit **tout** le jeu (menu, pages, Guide, objets, succès, bestiaire, événements, fil d'actualités, fenêtres et messages). La page se recharge et ta partie est gardée.
- La langue est mémorisée à part (clé `empire-pigeons-v1-lang`) : elle n'est **pas** dans la sauvegarde, donc Reset, import et export ne la touchent pas, et aucune migration n'est nécessaire. Nombres en anglais (1.5K, 2.3M, 1.2B, 1.2T, Qa, Qi…), « Guide > Lire les grands nombres » traduit aussi.
- **Système de traduction** : `tr('texte français')` + dictionnaire `EN` (en haut du script). Toute chaîne française affichée passe par `tr()` ; les blocs de texte de la page HTML sont traduits au chargement (`trStatic`). Pour ajouter un texte : l'écrire en français avec `tr()` et ajouter la ligne anglaise dans `EN`. En anglais, `MISS` (console : `MISS`) liste les textes sans traduction.
- Le titre « Empire des Pigeons » devient « Pigeon Empire » en anglais. Le fichier de sauvegarde garde le même nom dans les deux langues.
- Python et C restent en français (inchangés).

## v7.1 : sauvegarde par texte (version navigateur)
- Nouvelle carte **Sauvegarde par texte** dans Options : **📋 Copier mon code** (un texte du genre `EDP1.xxxxxxxx.…`, copié dans le presse-papiers) et **📥 Charger ce code** (colle un code dans le champ, puis confirme). Pratique pour passer sa partie d'un téléphone à un ordinateur sans fichier.
- Le code contient une somme de contrôle : un code tronqué ou modifié est refusé avec un message clair. Espaces et retours à la ligne collés avec le code sont ignorés. Le chargement écrase la partie en cours (confirmation par double clic).
- L'import par texte et l'import par fichier partagent maintenant la même fonction (`applyImport`), donc le même nettoyage et les mêmes protections. La langue n'est pas dans le code (elle reste celle de l'appareil).
- Traduit en anglais. Aucun nouveau champ de sauvegarde, aucune migration. Python et C inchangés.

## v7.2 : accessibilité (version navigateur)
- Nouvelle carte **Accessibilité** dans Options :
  - **Taille du texte** : Normal / Grand (115 %) / Très grand (130 %). Tous les textes grossissent ; la mise en page tient sur un écran de 360 px.
  - **Mode daltonien** : palette Okabe-Ito (bleu, orange, vert, rose) à la place des palettes d'ères et de Noël, et bordures **en pointillés** pour ce qui est indisponible (objets trop chers, succès à venir) afin que la couleur ne soit pas le seul signal.
  - **Nombres flottants** : interrupteur pour couper les « +12 » qui s'envolent à chaque clic et à chaque achat.
- Les trois réglages sont **conservés par Reset**. Nouveaux champs de sauvegarde `fs`, `cb`, `nofl` (nettoyés au chargement). Pas de migration : les anciennes sauvegardes démarrent en texte normal, couleurs normales, nombres flottants affichés.
- Traduit en anglais. Python et C inchangés.

## v7.3 : courbe de production (version navigateur)
- Nouveau graphique **📈 Production (dernière heure)** en haut de la page Statistiques : miettes par seconde, un échantillon par minute, avec les valeurs max / moyenne / actuelle. Les trous (jeu fermé plus de 2 min 30) restent visibles comme des coupures, et un pic (frénésie, pigeon doré) se voit.
- **L'historique est gardé dans la sauvegarde** (champ `hist`, 70 points maximum, environ 1,4 Ko) : la courbe survit aux fermetures. Un Reset l'efface ; une renaissance ne l'efface pas (la chute de production se voit).
- Graphique en SVG (aucune librairie), qui suit les couleurs de l'ère, de Noël et du mode daltonien. Traduit en anglais.
- Nouveau champ de sauvegarde `hist` (nettoyé au chargement : valeurs invalides, futures ou négatives ignorées). Pas de migration. Python et C inchangés.

## v7.4 : musique générative (version navigateur)
- Nouvelle **musique d'ambiance** générée en direct par Web Audio (aucun fichier audio) : des accords doux (nappes de sinus/triangle filtrées, avec un léger écho) qui changent toutes les 7 à 9,5 s, plus de rares notes de cloche. Chaque **ère a sa tonalité et ses accords** (do majeur à l'ère 0, puis ré lydien, mi mineur, fa, sol, la mineur, si).
- **Désactivée par défaut.** Dans Options (carte Son) : interrupteur **Musique** et curseur **Volume de la musique** (40 % par défaut), indépendants des effets sonores et de l'ambiance (roucoulements). Le bouton muet 🔊 coupe aussi la musique. Elle s'arrête quand l'onglet est caché et reprend au retour.
- Niveau sonore vérifié par rendu hors ligne : pic de 0,30 au volume maximum dans le pire cas (3 accords superposés), environ 0,12 au volume par défaut.
- Nouveaux champs de sauvegarde `music` et `vmus` (conservés par Reset, nettoyés au chargement). Pas de migration : les anciennes sauvegardes démarrent musique coupée. La musique démarre après le premier clic ou la première touche (règle des navigateurs).
- Traduit en anglais. Python et C inchangés.

## v7.5 : le jeu est découpé en plusieurs fichiers (version navigateur)
- Le gros `index.html` (230 Ko) est découpé en **`index.html`** (la page), **`style.css`** et **17 fichiers dans `js/`**. **Aucun changement de comportement** : le code est le même, ligne pour ligne, coupé aux mêmes endroits. Seules 3 petites fonctions (`xmasSeason`, `seasonKey`, `xmasEff`) ont été remontées dans `state.js`, car elles sont appelées au chargement avant l'endroit où elles étaient écrites.
- **Ça marche toujours en ouvrant `index.html` directement** (double-clic), sans serveur et sans outil de build : ce sont des scripts classiques (`<script src>`), pas des modules ES (ceux-ci sont bloqués par les navigateurs sur `file://`). Garde le dossier `js/` et `style.css` à côté de `index.html`.
- **L'ordre des scripts compte** (ils partagent la même portée, comme avant). Il est fixé dans `index.html`, dans cet ordre :

| # | Fichier | Contenu | Taille |
|---|---|---|---|
| 1 | `js/i18n.js` | langue, `tr()` | 0.4 Ko |
| 2 | `js/en.js` | dictionnaire français → anglais | 61.0 Ko |
| 3 | `js/i18n-static.js` | traduction des textes de la page | 1.4 Ko |
| 4 | `js/data.js` | objets, messages, skins, espèces, défis | 8.0 Ko |
| 5 | `js/state.js` | état `S`, sauvegarde, migration, nettoyage, formules | 6.7 Ko |
| 6 | `js/collection.js` | skins, bestiaire, pigeons de l'arène | 4.0 Ko |
| 7 | `js/shop.js` | boutique, achat en lot, `render()` | 3.1 Ko |
| 8 | `js/achievements.js` | succès | 10.4 Ko |
| 9 | `js/ui.js` | navigation, thèmes, Noël, effets, bannières, toasts | 11.4 Ko |
| 10 | `js/audio.js` | sons et musique | 5.3 Ko |
| 11 | `js/chat-news.js` | chat, fil d'actualités | 6.2 Ko |
| 12 | `js/events.js` | bonus, événements aléatoires | 7.0 Ko |
| 13 | `js/prestige.js` | renaissance, défis, ascension, pigeon doré | 12.4 Ko |
| 14 | `js/guide.js` | Guide et mise à jour des pages | 5.7 Ko |
| 15 | `js/loop.js` | sauvegarde, courbe, clic, boucle principale, reset | 5.0 Ko |
| 16 | `js/away-io.js` | retour hors ligne, export/import | 5.7 Ko |
| 17 | `js/init.js` | options et démarrage |
| 18 | `js/tutorial.js` | mini-tutoriel du premier lancement | 4.4 Ko |

- **Pour ajouter du code** : l'écrire dans le fichier du thème concerné. Pour un nouveau fichier, ajouter sa balise `<script>` dans `index.html` à la bonne place. Une fonction appelée **au chargement** doit être écrite *avant* son appel (dans le même fichier ou un fichier précédent) : un `function` déclaré plus bas n'est visible dans un autre fichier qu'une fois ce fichier chargé. Les nouveaux textes suivent toujours la règle `tr()` + dictionnaire `en.js`.
- `lancer.py` envoie maintenant l'en-tête `Cache-Control: no-cache` pour qu'une mise à jour ne soit pas masquée par d'anciens fichiers en cache.
- Rien dans la sauvegarde, aucune migration : une partie de la v7.4 se charge telle quelle. Python et C inchangés.

## v7.6 : mini-tutoriel (version navigateur)
- **Tutoriel de 3 étapes** au premier lancement, dans une bulle en bas de l'écran avec un **halo pulsant** sur l'élément à toucher : (1) cliquer 5 fois sur la baguette et atteindre 15 miettes, (2) acheter une **Mamie du banc** (la boutique défile dans la vue si besoin), (3) découvrir le menu ☰ (améliorations, renaissance, succès, Guide). Il se termine avec « C'est parti ! », en ouvrant le menu, ou avec **Passer** à tout moment.
- Les étapes se déduisent de l'état du jeu (rien à retenir) : fermer la page ou changer de langue en cours de route reprend au bon endroit. La bulle se cache hors de la page Clicker.
- **Jamais pour un joueur avancé** : une partie de plus de 1 000 miettes gagnées, ou avec une renaissance, des plumes ou des étoiles, ne le voit pas (ancienne sauvegarde ou import compris). Un Reset ne le relance pas.
- Nouveau champ de sauvegarde `tuto` (0 ou 1, nettoyé au chargement ; conservé par Reset). Pas de migration. Nouveau fichier `js/tutorial.js`, chargé en dernier. Respecte `prefers-reduced-motion` (halo sans pulsation). Traduit en anglais. Python et C inchangés.

## Publier sur GitHub Pages
- Le dossier **`a-publier/`** contient la version « tout-en-un » (un seul `index.html`, CSS et scripts intégrés, plus `logo.svg`). C'est **uniquement** ce qu'il faut envoyer à la racine du dépôt : plus de risque d'oublier `style.css` ou `js/` (page sans mise en forme).
- Il est fabriqué à partir de `js-html/` par `python outils/assembler.py` (vérifie au passage que rien n'est cassé : balises, `</script`, etc.). Il est identique à la version découpée (comparé sur 20 étapes en français et en anglais).
- Les sources de travail restent dans `js-html/` ; `LISEZ-MOI.txt` (à la racine du zip) résume la mise en ligne.
