# Empire des Pigeons (v6.2)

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
