# Empire des Pigeons (v6.9)

Un clicker drôle : jette des baguettes, nourris des pigeons parisiens, achète une mamie, un touriste, la Tour Eiffel.

Le même jeu dans plusieurs langages, un dossier par langage. La version est dans le nom du zip (v1, v2...) et le code de chaque dossier est mis à jour à chaque fois.

| Dossier | Comment lancer |
|---|---|
| `js-html/lancer.py` | **Recommandé** : double-clique (ou `python lancer.py`), le jeu s'ouvre sur `http://localhost:8765` et ta partie est gardée par le navigateur. Rouvre-le toujours avec ce lanceur. |
| `js-html/index.html` | Ouvrable directement, mais le navigateur peut oublier la partie (utilise alors « Sauvegarder dans un fichier »). |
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
