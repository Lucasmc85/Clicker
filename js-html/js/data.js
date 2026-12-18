// Empire des Pigeons — Données : objets, messages, skins, espèces, défis
const UPS = [
  {id:'gants', ic:'🧤', name:tr('Gants de boulanger'), desc:tr('+0,2 miette par clic. Très professionnel.'), base:30, click:1},
  {id:'mamie', ic:'👵', name:tr('Mamie du banc'), desc:tr('Parle seule, jette du pain sec.'), base:15, cps:0.13},
  {id:'touriste', ic:'🧳', name:tr('Touriste perdu'), desc:tr('Cherche la Tour Eiffel, nourrit tout le monde.'), base:120, cps:0.715},
  {id:'terrasse', ic:'☕', name:tr('Terrasse de café'), desc:tr('Les miettes de croissant tombent toutes seules.'), base:700, cps:2.73},
  {id:'greve', ic:'🪧', name:tr('Boulanger en grève'), desc:tr('Jette tout le stock, par principe.'), base:3500, cps:8.58},
  {id:'statue', ic:'🗿', name:tr('Statue de la place'), desc:tr('Les pigeons s\u2019y posent. Elle ne dit rien.'), base:18000, cps:27.3},
  {id:'tour', ic:'🗼', name:tr('Tour Eiffel'), desc:tr('Un perchoir de 330 mètres. Vue imprenable.'), base:100000, cps:92.3},
  {id:'influ', ic:'📱', name:tr('Pigeon influenceur'), desc:tr('Ses abonnés sont tous des pigeons.'), base:500000, cps:286},
  {id:'mairie', ic:'🏛️', name:tr('Mairie capturée'), desc:tr('Un arrêté interdit de chasser les pigeons. Évidemment.'), base:2500000, cps:897},
  {id:'lune', ic:'🌙', name:tr('Pigeon sur la Lune'), desc:tr('Visa spatial obtenu. Personne ne sait comment.'), base:15000000, cps:3380},
  {id:'colombier', ic:'🏠', name:tr('Colombier de quartier'), desc:tr("Un pigeon par fenêtre. Les voisins râlent."), base:80000000, cps:11400, r:1},
  {id:'trader', ic:'📈', name:tr('Pigeon trader'), desc:tr("Il achète haut, vend bas, picore la différence."), base:500000000, cps:46200, r:1},
  {id:'armee', ic:'🎖️', name:tr('Armée de pigeons'), desc:tr("Au pas de l'oie. Enfin, du pigeon."), base:3000000000, cps:172000, r:2},
  {id:'satellite', ic:'🛰️', name:tr('Satellite à miettes'), desc:tr("Livraison orbitale, sans frais de port."), base:20000000000, cps:738000, r:2},
  {id:'station', ic:'🚀', name:tr('Station orbitale'), desc:tr("Des pigeons en apesanteur. Ils adorent."), base:150000000000, cps:3510000, r:3},
  {id:'planete', ic:'🪐', name:tr('Planète Colombe'), desc:tr("Gravité réglée sur les ailes."), base:1000000000000, cps:15100000, r:3},
  {id:'galaxie', ic:'🌌', name:tr('Galaxie plumée'), desc:tr("Cent milliards d'étoiles, autant de perchoirs."), base:8000000000000, cps:78000000, r:4},
  {id:'multivers', ic:'♾️', name:tr('Multivers de pigeons'), desc:tr("Dans chaque univers, une baguette et un pigeon."), base:60000000000000, cps:373000000, r:5}
];
const MSGS = [
  [0,tr('Clique sur la baguette. Les pigeons feront le reste.')],
  [20,tr('Un pigeon te regarde. Il a l\u2019air de te juger.')],
  [100,tr('Trois pigeons. Ils ont déjà un groupe WhatsApp.')],
  [500,tr('Un monsieur en costume t\u2019observe. C\u2019est un pigeon déguisé.')],
  [2500,tr('La mairie t\u2019appelle. Tu ne décroches pas.')],
  [12000,tr('Les pigeons ont élu un porte-parole. Il roucoule fort.')],
  [60000,tr('Les pigeons ont renommé une rue à ton nom. Rue Miette.')],
  [300000,tr('Tu as plus de pigeons que Paris n\u2019a de touristes.')],
  [2000000,tr('L\u2019Empire est total. Les baguettes tremblent.')],
  [3e8,tr('Les pigeons ont ouvert une ambassade. Elle a un balcon.')], [3e9,tr('Un satellite livre des miettes. Les astronomes sont perplexes.')], [5e10,tr('Une planète porte ton nom. Elle sent la baguette.')], [1e12,tr('Les galaxies se plient en deux pour te saluer.')]
];
const SKINS = [
  {id:'base', ic:'🥖', n:tr('Baguette'), a:null},
  {id:'croissant', ic:'🥐', n:tr('Croissant'), a:'a2', h:['#fde68a','#fbbf24','#fb923c','#f472b6']},
  {id:'painmie', ic:'🍞', n:tr('Pain de mie'), a:'a9', h:['#fef3c7','#fde68a','#fdba74','#fcd34d']},
  {id:'bretzel', ic:'🥨', n:tr('Bretzel'), a:'u2', h:['#a16207','#d97706','#fbbf24','#fde68a']},
  {id:'bagel', ic:'🥯', n:tr('Bagel'), a:'h3', h:['#fcd34d','#f59e0b','#d97706','#fef3c7']},
  {id:'doree', ic:'🥖', n:tr('Baguette dorée'), a:'g2', f:'sepia(1) saturate(3) hue-rotate(-8deg) brightness(1.15)', h:['#fde047','#fbbf24','#f59e0b','#fef9c3']},
  {id:'cristal', ic:'🥖', n:tr('Baguette de cristal'), a:'r7', f:'hue-rotate(170deg) saturate(1.6) brightness(1.2)', h:['#a5f3fc','#67e8f9','#818cf8','#e0e7ff']},
  {id:'arcenciel', ic:'🥖', n:tr('Baguette arc-en-ciel'), a:'r8', f:'hue-rotate(290deg) saturate(1.8)', h:['#f87171','#fde047','#4ade80','#60a5fa','#c084fc']},
  {id:'sable', ic:'🍪', n:tr('Sablé de Noël'), a:'x2', h:['#86efac','#f87171','#fde047','#e2e8f0']},
  {id:'couronne', ic:'👑', n:tr('Couronne impériale'), a:'z1', h:['#fde047','#f59e0b','#f472b6','#c084fc']}
];
const SP = [
  {id:'biset', n:tr('Biset commun'), d:tr("Le classique. Il te juge depuis le début."), h:tr("Fais ton premier clic."), f:'', c:() => S.clicks >= 1},
  {id:'ramier', n:tr('Pigeon ramier'), d:tr("Gros, lent, très sûr de lui. Mange pour trois."), h:tr("Récolte 1 000 miettes."), f:'brightness(.85) saturate(1.3) hue-rotate(-20deg)', c:() => S.total >= 1e3},
  {id:'colombin', n:tr('Colombin'), d:tr("Timide. Habite un trou dans le mur de la mamie."), h:tr("Possède 10 mamies du banc."), f:'brightness(.7) hue-rotate(200deg)', c:() => (S.owned.mamie || 0) >= 10},
  {id:'tourterelle', n:tr('Tourterelle'), d:tr("Elle roucoule en stéréo. Les chats la détestent."), h:tr("Repousse 5 chats."), f:'sepia(.7) saturate(1.5) brightness(1.05)', c:() => S.chats >= 5},
  {id:'voy', n:tr('Pigeon voyageur'), d:tr("Livre le courrier. N'a jamais lu une seule adresse."), h:tr("Attrape un pigeon voyageur."), f:'hue-rotate(140deg) saturate(1.8)', c:null},
  {id:'glouton', n:tr('Pigeon glouton'), d:tr("A tout vu, tout mangé. Surtout la pluie de miettes."), h:tr("Attrape les 5 miettes d'une pluie de miettes."), f:'sepia(1) saturate(2) hue-rotate(-30deg) brightness(.9)', c:null},
  {id:'dore', n:tr('Pigeon doré'), d:tr("Brille un peu trop pour un oiseau de gouttière."), h:tr("Attrape un pigeon doré."), f:'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)', c:() => S.golds >= 1},
  {id:'metro', n:tr('Pigeon gréviste'), d:tr("Syndiqué. Ne vole plus que les jours fériés."), h:tr("Désamorce une grève du métro."), f:'hue-rotate(300deg) saturate(2)', c:null},
  {id:'pluie', n:tr('Pigeon trempé'), d:tr("A pris l'averse de plein fouet. En parle encore."), h:tr("Profite d'une éclaircie après une averse."), f:'brightness(.75) saturate(1.6) hue-rotate(185deg)', c:null},
  {id:'trader', n:tr('Pigeon trader'), d:tr("Achète haut, vend bas, picore la différence."), h:tr("Possède un pigeon trader."), f:'grayscale(1) contrast(1.4)', c:() => (S.owned.trader || 0) >= 1},
  {id:'astro', n:tr('Pigeon astronaute'), d:tr("A un visa spatial et aucune idée de comment."), h:tr("Possède un pigeon sur la Lune."), f:'hue-rotate(80deg) saturate(1.4) brightness(1.2)', c:() => (S.owned.lune || 0) >= 1},
  {id:'noel', n:tr('Pigeon de Noël'), d:tr("Porte un bonnet. En est très fier."), h:tr("Attrape le Père Noël."), f:'hue-rotate(330deg) saturate(2.4)', c:() => (S.santa || 0) >= 1},
  {id:'fantome', n:tr('Pigeon fantôme'), d:tr("Ne se montre qu'après minuit. Traverse les baguettes."), h:tr("Clique entre minuit et 5 h du matin."), f:'brightness(1.5) saturate(.2) opacity(.8)', c:() => !!S.night},
  {id:'imperial', n:tr('Pigeon impérial'), d:tr("Le seul. L'unique. L'Empire, c'est lui."), h:tr("Débloque tous les autres succès."), f:'sepia(1) saturate(3) hue-rotate(250deg) brightness(1.1)', c:() => !!S.ach.z1}
];
const CHAL = [
  {id:'gants', ic:'🧤', n:tr('Sans gants'), d:tr("Interdit d'acheter des gants de boulanger.")},
  {id:'paliers', ic:'🚫', n:tr('Sans paliers'), d:tr("Interdit d'acheter des paliers d'amélioration.")},
  {id:'clics', ic:'🙌', n:tr('Mains dans les poches'), d:tr("Les clics ne rapportent plus rien. Les pigeons font tout.")},
  {id:'mini', ic:'📦', n:tr('Minimaliste'), d:tr("50 exemplaires maximum de chaque objet.")}
];
const chalName = id => (CHAL.find(x => x.id === id) || {}).n || '';
const chalBlock = u => S.chal === 'gants' && u.id === 'gants';
