/* Données des jeux de la page (version 2). Source : ../cours/01-natures-et-fonctions.md. */

/* ---------- L'interview : chaque groupe répond à « Qui es-tu ? » et « Que fais-tu ? » ---------- */
/* g = groupe (n nature, f fonction, fait = sa réponse) ; v = le verbe ; mots = [mot, nature, réponse du mot à « Que fais-tu ? »] */
const VERBE_FAIT = "Ton cours ne me donne pas de poste : je suis le verbe, le cœur de la phrase. Les groupes travaillent autour de moi.";
const INTERVIEWS = [
  { titre: "Paul regarde la mer.", groupes: [
    { t: "Paul", n: "nom-propre", f: "gs", fait: "C’est moi qui regarde. « C’est Paul qui regarde » : ça marche.", mots: [["Paul", "nom-propre", "Je suis tout le groupe à moi seul : je suis le sujet."]] },
    { t: "regarde", v: true, mots: [["regarde", "verbe", VERBE_FAIT]] },
    { t: "la mer", n: "gn", f: "cdv", fait: "Paul regarde quoi ? La mer : collée au verbe, sans petit mot.", fin: ".", mots: [["la", "det-article", "Pas de poste à moi : je suis le portier du nom « mer »."], ["mer", "nom-commun", "Je suis le chef du groupe « la mer ». C’est le groupe entier qui a un poste : CDV."]] }
  ] },
  { titre: "Je regarde Paul.", groupes: [
    { t: "Je", n: "pronom-pers", f: "gs", fait: "C’est moi qui regarde.", mots: [["Je", "pronom-pers", "Je suis tout le groupe à moi seul : je suis le sujet."]] },
    { t: "regarde", v: true, mots: [["regarde", "verbe", VERBE_FAIT]] },
    { t: "Paul", n: "nom-propre", f: "cdv", fait: "Cette fois, c’est moi qu’on regarde : collé au verbe. Même nature, autre poste !", fin: ".", mots: [["Paul", "nom-propre", "Je suis tout le groupe à moi seul : je suis CDV."]] }
  ] },
  { titre: "Il vend un ordinateur à Pierre.", groupes: [
    { t: "Il", n: "pronom-pers", f: "gs", fait: "C’est moi qui vends.", mots: [["Il", "pronom-pers", "Je suis le sujet."]] },
    { t: "vend", v: true, mots: [["vend", "verbe", VERBE_FAIT]] },
    { t: "un ordinateur", n: "gn", f: "cdv", fait: "Il vend quoi ? Un ordinateur, collé au verbe. Il LE vend.", mots: [["un", "det-article", "Pas de poste à moi : je suis le portier du nom « ordinateur »."], ["ordinateur", "nom-commun", "Je suis le chef du groupe « un ordinateur », qui est CDV."]] },
    { t: "à Pierre", n: "gnp", f: "civ", fait: "On vend quelque chose À quelqu’un : il LUI vend un ordinateur.", fin: ".", mots: [["à", "prep", "Pas de poste à moi : je suis le pont qui ouvre le groupe « à Pierre »."], ["Pierre", "nom-propre", "Je suis le chef du groupe « à Pierre », qui est CIV."]] }
  ] },
  { titre: "Ces fleurs sont superbes.", groupes: [
    { t: "Ces fleurs", n: "gn", f: "gs", fait: "Ce sont ces fleurs qui sont superbes.", mots: [["Ces", "det-dem", "Pas de poste à moi : je suis le portier du nom « fleurs »."], ["fleurs", "nom-commun", "Je suis le chef du groupe « ces fleurs », qui est sujet."]] },
    { t: "sont", v: true, mots: [["sont", "verbe", "Je suis le verbe être : je fais « = » entre le sujet et l’attribut."]] },
    { t: "superbes", n: "adj-qual", f: "attr", fait: "Ces fleurs = superbes. Elles LE sont.", fin: ".", mots: [["superbes", "adj-qual", "Je suis tout le groupe à moi seul : attribut du sujet."]] }
  ] },
  { titre: "Michel est réveillé par un bruit épouvantable.", groupes: [
    { t: "Michel", n: "nom-propre", f: "gs", fait: "C’est Michel qui est réveillé : je subis l’action (phrase passive).", mots: [["Michel", "nom-propre", "Je suis le sujet."]] },
    { t: "est réveillé", v: true, mots: [["est réveillé", "verbe", "Je suis le verbe, au passif : être + participe passé."]] },
    { t: "par un bruit épouvantable", n: "gnp", f: "cvp", fait: "C’est moi qui fais l’action : à l’actif, « un bruit épouvantable réveille Michel ».", fin: ".", mots: [["par", "prep", "Pas de poste à moi : je suis le pont du groupe."], ["un", "det-article", "Pas de poste à moi : je suis le portier du nom « bruit »."], ["bruit", "nom-commun", "Je suis le chef du groupe, qui est complément du verbe passif."], ["épouvantable", "adj-qual", "Moi, j’ai un poste DANS le groupe : je complète le nom « bruit ». Je suis épithète."]] }
  ] },
  { titre: "Le matin, il nourrit les poules.", groupes: [
    { t: "Le matin", n: "gn", f: "cc", fait: "On peut me déplacer (il nourrit les poules le matin) et m’enlever (il nourrit les poules).", sep: ",", mots: [["Le", "det-article", "Pas de poste à moi : je suis le portier du nom « matin »."], ["matin", "nom-commun", "Je suis le chef du groupe « le matin », qui est complément circonstanciel."]] },
    { t: "il", n: "pronom-pers", f: "gs", fait: "C’est moi qui nourris.", mots: [["il", "pronom-pers", "Je suis le sujet."]] },
    { t: "nourrit", v: true, mots: [["nourrit", "verbe", VERBE_FAIT]] },
    { t: "les poules", n: "gn", f: "cdv", fait: "Il nourrit qui ? Les poules : collé au verbe. Il LES nourrit.", fin: ".", mots: [["les", "det-article", "Pas de poste à moi : je suis le portier du nom « poules »."], ["poules", "nom-commun", "Je suis le chef du groupe « les poules », qui est CDV."]] }
  ] },
  { titre: "Mon ami Frédéric arrive demain.", groupes: [
    { t: "Mon ami Frédéric", n: "gn", f: "gs", fait: "C’est mon ami Frédéric qui arrive.", mots: [["Mon", "det-poss", "Pas de poste à moi : je suis le portier du nom « ami »."], ["ami", "nom-commun", "Je suis le chef du groupe, qui est sujet."], ["Frédéric", "nom-propre", "J’ai un poste DANS le groupe : mon ami = Frédéric, la même personne. Je suis apposition."]] },
    { t: "arrive", v: true, mots: [["arrive", "verbe", VERBE_FAIT]] },
    { t: "demain", n: "adverbe", f: "cc", fait: "On peut me déplacer (demain, mon ami Frédéric arrive) et m’enlever (mon ami Frédéric arrive).", fin: ".", mots: [["demain", "adverbe", "Je suis tout le groupe à moi seul : complément circonstanciel."]] }
  ] }
];

/* ---------- Tri : nature (qui es-tu ?) ou fonction (que fais-tu ?) ---------- */
const TRI = [
  ["nom propre", "n"], ["sujet", "f"], ["préposition", "n"], ["CDV", "f"], ["groupe nominal prépositionnel", "n"], ["attribut du sujet", "f"],
  ["adjectif qualificatif", "n"], ["complément circonstanciel", "f"], ["proposition", "n"], ["CIV", "f"], ["pronom personnel", "n"],
  ["épithète", "f"], ["verbe à l’infinitif", "n"], ["complément du nom", "f"], ["déterminant possessif", "n"], ["apposition", "f"],
  ["groupe nominal", "n"], ["complément du verbe passif", "f"], ["adverbe", "n"], ["complément du présentatif", "f"],
  ["conjonction de coordination", "n"], ["complément du verbe impersonnel", "f"], ["groupe adjectival", "n"], ["complément de l’adjectif", "f"]
];

/* ---------- Colorie la phrase : une couleur par famille ---------- */
const PALETTE = [
  ["nom", "nom", "nom"], ["det", "det", "déterminant"], ["adj", "adj", "adjectif"], ["pro", "pro", "pronom"], ["verbe", "verbe", "verbe"],
  ["adv", "adv", "adverbe"], ["prep", "prep", "préposition"], ["coord", "conj", "conj. de coordination"], ["sub", "conj", "conj. de subordination"], ["interj", "interj", "interjection"]
];
/* chaque mot : [mot, famille du jeu] (null = ponctuation) */
const COLORIER = [
  [["Oh", "interj"], ["!", null], ["Mon", "det"], ["petit", "adj"], ["chat", "nom"], ["dort", "verbe"], ["souvent", "adv"], ["sur", "prep"], ["le", "det"], ["canapé", "nom"], [",", null], ["mais", "coord"], ["il", "pro"], ["ronronne", "verbe"], ["quand", "sub"], ["tu", "pro"], ["arrives", "verbe"], [".", null]],
  [["Les", "det"], ["quatre", "adj"], ["premiers", "adj"], ["élèves", "nom"], ["ont reçu", "verbe"], ["quelques", "det"], ["bonbons", "nom"], [".", null]],
  [["Zut", "interj"], ["!", null], ["Ces", "det"], ["trois", "adj"], ["livres", "nom"], ["sont tombés", "verbe"], ["sous", "prep"], ["la", "det"], ["table", "nom"], ["parce que", "sub"], ["tu", "pro"], ["courais", "verbe"], ["trop", "adv"], ["vite", "adv"], [".", null]],
  [["Pierre", "nom"], ["et", "coord"], ["Bob", "nom"], ["regardent", "verbe"], ["ce", "det"], ["film", "nom"], [",", null], ["donc", "coord"], ["ils", "pro"], ["restent", "verbe"], ["très", "adv"], ["calmes", "adj"], [".", null]],
  [["Quel", "det"], ["beau", "adj"], ["cadeau", "nom"], ["!", null], ["Je", "pro"], ["le", "pro"], ["garde", "verbe"], ["dans", "prep"], ["le", "det"], ["tiroir", "nom"], [".", null]]
];
/* l'aide quand le mot est mal colorié : le truc de la famille */
const AIDE_FAMILLE = {
  nom: "Un ou le devant : c’est un nom.", det: "Le portier : il arrive le premier devant le nom (un adjectif peut se glisser entre).", adj: "Une étiquette sur le nom ; ou un nombre APRÈS le portier.",
  pro: "À la place d’un nom ; « le » devant un VERBE = pronom.", verbe: "Il se conjugue : hier / demain, il change.", adv: "Une nuance, et il ne change jamais de forme.",
  prep: "Le mot-pont devant un groupe : Adam part pour Anvers…", coord: "Mais où est donc Ornicar ?", sub: "Elle accroche une phrase à une autre (que, quand, parce que…).", interj: "Un cri tout seul !"
};

/* ---------- Le détective pas à pas : les 9 questions, dans l'ordre ---------- */
/* « {g} » est remplacé par le groupe. oui = ce qu'on dit quand la réponse est oui, non = quand c'est non. */
const DETECTIVE = [
  { q: "Est-ce que « {g} » complète directement un nom, un adjectif ou un adverbe, sans verbe entre les deux ?", oui: "Oui : « {g} » complète un mot à l’intérieur d’un groupe.", non: "Non : « {g} » ne complète pas directement un nom, un adjectif ou un adverbe : c’est un morceau de la phrase.", fct: ["epi", "appo", "cnom", "cadj", "cadv"] },
  { q: "Est-ce qu’il vient juste après voici, voilà, il y a ou c’est ?", oui: "Oui : il y a un présentatif juste devant.", non: "Non : pas de voici, voilà, il y a, c’est devant lui.", fct: ["cpres"] },
  { q: "Est-ce qu’il suit un verbe impersonnel (le « il » fantôme, qui ne remplace personne) ?", oui: "Oui : le « il » ne remplace personne (il faut, il s’agit, il suffit…).", non: "Non : pas de « il » fantôme ici.", fct: ["cvi"] },
  { q: "« C’est {g} qui… » ou « Qui est-ce qui / Qu’est-ce qui… ? » : est-ce que ça marche ?", oui: "Oui : c’est lui le sujet.", non: "Non : « C’est {g} qui… » ne marche pas.", fct: ["gs"] },
  { q: "Le verbe est-il passif, et « {g} » fait-il l’action (avec par ou de) ?", oui: "Oui : à l’actif, il deviendrait sujet.", non: "Non : pas de verbe passif avec celui qui fait l’action.", fct: ["cvp"] },
  { q: "Le verbe est-il être ou un verbe copule (sembler, devenir, rester, avoir l’air…) ?", oui: "Oui : le verbe fait « = » entre le sujet et lui.", non: "Non : ce n’est pas un verbe être ni copule.", fct: ["attr"] },
  { q: "Le verbe se construit-il avec « à » ou « de » (vendre À quelqu’un, penser À…), ou « {g} » est-il lui, leur, ou y (= à cela) ?", oui: "Oui : il se remplace par lui, leur, ou y (= à cela).", non: "Non : le verbe ne se construit pas avec à ou de ici (un lieu ou un moment, ce n’est pas ça).", fct: ["civ"] },
  { q: "Peux-tu le déplacer ET le supprimer, et la phrase tient ?", oui: "Oui : il se promène et on peut l’enlever.", non: "Non : sans lui, ou ailleurs, la phrase ne va plus.", fct: ["cc"] },
  { q: "Alors il est collé au verbe, sans préposition…", oui: "C’est le complément direct du verbe.", non: "", fct: ["cdv"] }
];
