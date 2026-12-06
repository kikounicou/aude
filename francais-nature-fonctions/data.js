/* Révision français 2e : natures et fonctions. Toutes les données de la page (leçon, trucs, exercices).
   Source unique : ../cours/01-natures-et-fonctions.md (le cours de l'école). Les trucs mnémotechniques sont des aides
   pour retenir ; les définitions et les exemples marqués « cours » viennent de la farde. */

/* ---------- les catégories : natures (en couleur) et fonctions (en noir) ---------- */
/* fam = la famille de couleur ; carte = l'endroit de la page où l'on revoit la notion */
const CATS = {
  /* natures des mots — variables */
  "nom-commun":  { l: "nom commun", fam: "nom", carte: "c-nom", truc: "Tu peux mettre « un » ou « le » devant : un tableau, la liberté. Il désigne un être, un objet, une idée, un sentiment." },
  "nom-propre":  { l: "nom propre", fam: "nom", carte: "c-nom", truc: "Une majuscule, et un seul au monde : Paul, Bruxelles." },
  "pronom-pers": { l: "pronom personnel", fam: "pro", carte: "c-pronom", truc: "PRO-nom = à la place du nom : Pierre → il. (il, ils, vous, toi, y, le devant un verbe…)" },
  "pronom-dem":  { l: "pronom démonstratif", fam: "pro", carte: "c-pronom", truc: "Il montre, mais AUCUN nom ne le suit : ceux-ci, ceux-là." },
  "det-article": { l: "déterminant article", fam: "det", carte: "c-det", truc: "Le portier de base : le, la, les, un, une, des… toujours devant le nom." },
  "det-poss":    { l: "déterminant possessif", fam: "det", carte: "c-det", truc: "À qui ? mon, ton, son… + un nom : mon frère." },
  "det-dem":     { l: "déterminant démonstratif", fam: "det", carte: "c-det", truc: "Il montre, et un nom suit (parfois avec un adjectif entre) : ce film, ces quatre alpinistes." },
  "det-excl":    { l: "déterminant exclamatif", fam: "det", carte: "c-det", truc: "Quel… ! → la phrase finit par un point d’exclamation." },
  "det-interr":  { l: "déterminant interrogatif", fam: "det", carte: "c-det", truc: "Quel… ? → la phrase finit par un point d’interrogation." },
  "det-num":     { l: "déterminant numéral", fam: "det", carte: "p-portier", truc: "Un nombre SEUL devant le nom : c’est lui le portier. Quatre rennes." },
  "det-indef":   { l: "déterminant indéfini", fam: "det", carte: "p-portier", truc: "Une quantité floue, SEULE devant le nom : plusieurs élèves, quelques notes." },
  "adj-qual":    { l: "adjectif qualificatif", fam: "adj", carte: "c-adj", truc: "Il colle une qualité ou un état au nom : un chien féroce. Il s’accorde avec le nom." },
  "adj-card":    { l: "adjectif numéral cardinal", fam: "adj", carte: "p-portier", truc: "Un nombre APRÈS un portier (les, ces) : les quatre rennes. Cardinal = combien." },
  "adj-ord":     { l: "adjectif numéral ordinal", fam: "adj", carte: "p-ordinal", truc: "Le rang : première, deuxième… ORdinal = il ORdonne, il ORganise." },
  "adj-indef":   { l: "adjectif indéfini", fam: "adj", carte: "p-portier", truc: "Une quantité floue APRÈS un portier : les quelques notes." },
  "verbe":       { l: "verbe", fam: "verbe", carte: "c-verbe", truc: "Il se conjugue : mets-le au passé ou au futur, sa terminaison change. Action (courir) ou état (sembler)." },
  /* natures des mots — invariables */
  "adverbe":     { l: "adverbe", fam: "adv", carte: "c-adverbe", truc: "Il ne change jamais de forme (ni pluriel, ni féminin) et ajoute une nuance : très, souvent, bien, ici, peut-être, ne…jamais." },
  "prep":        { l: "préposition", fam: "prep", carte: "c-prep", truc: "Le petit mot-pont devant un groupe : « Adam part pour Anvers avec deux cents sous » (à, dans, par, pour, en, vers, avec, de, sans, sous) + chez, sur, après, avant… Attention : du, de la, des devant un nom sont des déterminants." },
  "conj-coord":  { l: "conjonction de coordination", fam: "conj", carte: "c-coord", truc: "« Mais où est donc Ornicar ? » : mais, ou, et, donc, or, ni, car. Elle relie deux choses de même valeur." },
  "conj-sub":    { l: "conjonction de subordination", fam: "conj", carte: "c-sub", truc: "Elle traîne un « QU » : que, quand, lorsque, puisque, dès que, parce que, quoique. Elle accroche une subordonnée à la principale. Mais « qui », « que », « où » juste après un nom (la fille qui aimait…) ne sont pas des conjonctions." },
  "interj":      { l: "interjection", fam: "interj", carte: "c-interj", truc: "Un cri qui tient tout seul, souvent avec « ! » : Oh ! Aïe ! Zut ! Ouf !" },
  /* natures des groupes */
  "gn":          { l: "groupe nominal (GN)", fam: "nom", carte: "e3", truc: "Son chef est un nom, sans petit mot-pont devant : la plus belle avenue de la ville." },
  "gnp":         { l: "groupe nominal prépositionnel (GNP)", fam: "prep", carte: "e3", truc: "Préposition + GN : à la côte belge. Le P à la fin = une Préposition au début." },
  "gip":         { l: "groupe infinitif prépositionnel (GIP)", fam: "verbe", carte: "e3", truc: "Préposition + verbe à l’infinitif : avant de partir, à se rendre." },
  "gpp":         { l: "groupe pronominal prépositionnel (GPP)", fam: "pro", carte: "e3", truc: "Préposition + pronom : par les siens." },
  "gadj":        { l: "groupe adjectival", fam: "adj", carte: "e3", truc: "Son chef est un adjectif : fier de son résultat." },
  "prop":        { l: "proposition", fam: "prop", carte: "e3", truc: "Il démarre sur que, quand, ce que, quiconque… suivi d’un verbe conjugué : que tu rentres tard. Même avec « par » ou « à » devant. (« la fille qui aimait… » reste un GN : son chef est « fille ».)" },
  "infinitif":   { l: "verbe à l’infinitif", fam: "verbe", carte: "e3", truc: "Un verbe tout seul, pas conjugué : bavarder, parler." },
  /* fonctions dans la phrase */
  "gs":    { l: "groupe sujet (GS)", fam: "fct", carte: "f-gs", truc: "« C’est … qui » marche, ou il répond à « Qui est-ce qui ? / Qu’est-ce qui ? » + verbe. Souvent, il fait varier le verbe." },
  "cdv":   { l: "complément direct du verbe (CDV)", fam: "fct", carte: "f-cdv", truc: "Collé directement au verbe, sans préposition (je ramasse des feuilles : « des » est un déterminant). On ne peut ni le déplacer ni l’enlever. Je LE regarde." },
  "civ":   { l: "complément indirect du verbe (CIV)", fam: "fct", carte: "f-civ", truc: "Le verbe se construit avec « à » ou « de » (vendre à quelqu’un, penser à…) ; il se remplace par lui, leur, ou y (= à cela) : il LUI vend, il Y pense." },
  "attr":  { l: "attribut du sujet", fam: "fct", carte: "f-attr", truc: "Après être ou un verbe copule (paraître, sembler, rester, devenir, demeurer, avoir l’air, se faire) : le verbe fait « = ». On le remplace par « le »." },
  "cvp":   { l: "complément du verbe passif", fam: "fct", carte: "f-cvp", truc: "Verbe passif + « par » ou « de » : c’est lui qui fait vraiment l’action. À l’actif, il redevient sujet." },
  "cvi":   { l: "complément du verbe impersonnel", fam: "fct", carte: "f-cvi", truc: "Après un verbe impersonnel (le « il » fantôme, qui ne remplace personne : il faut, il s’agit, il suffit, il fait beau) : ce qui suit est son complément." },
  "cpres": { l: "complément du présentatif", fam: "fct", carte: "f-cpres", truc: "Après voici, voilà, il y a, c’est : ce qui suit est son complément." },
  "cc":    { l: "complément circonstanciel (de phrase)", fam: "fct", carte: "f-cc", truc: "Tu peux le DÉPLACER et le SUPPRIMER : la phrase tient encore." },
  /* fonctions dans les groupes */
  "epi":   { l: "épithète", fam: "fct", carte: "fg", truc: "Un adjectif (ou un participe passé) seul qui complète un nom, sans passer par un verbe : le soldat inconnu (liée), ou après une virgule (détachée)." },
  "appo":  { l: "apposition", fam: "fct", carte: "fg", truc: "Un nom qui est la même personne ou la même chose : mon ami = Frédéric." },
  "cnom":  { l: "complément du nom", fam: "fct", carte: "fg", truc: "Il complète un nom, souvent avec « de » ou « en » : le journal d’Anne Frank." },
  "cadj":  { l: "complément de l’adjectif", fam: "fct", carte: "fg", truc: "Il complète un adjectif : difficile à vivre." },
  "cadv":  { l: "complément de l’adverbe", fam: "fct", carte: "fg", truc: "Il complète un adverbe : loin de chez moi." }
};

/* ---------- les voisins : les 3 mauvaises réponses les plus tentantes ---------- */
const VOISINS_MOT = {
  "nom-commun": ["adj-qual", "verbe", "nom-propre"], "nom-propre": ["nom-commun", "pronom-pers", "adj-qual"],
  "pronom-pers": ["det-article", "det-poss", "nom-propre"], "pronom-dem": ["det-dem", "pronom-pers", "adverbe"],
  "det-article": ["pronom-pers", "det-dem", "det-indef"], "det-poss": ["pronom-pers", "det-dem", "det-article"],
  "det-dem": ["pronom-dem", "det-article", "det-poss"], "det-excl": ["det-interr", "interj", "adj-qual"],
  "det-interr": ["det-excl", "det-indef", "pronom-pers"], "det-num": ["adj-card", "adj-ord", "det-indef"],
  "det-indef": ["adj-indef", "det-num", "adverbe"], "adj-qual": ["nom-commun", "adverbe", "adj-indef"],
  "adj-card": ["det-num", "adj-ord", "adj-qual"], "adj-ord": ["adj-card", "det-num", "adj-qual"],
  "adj-indef": ["det-indef", "adj-qual", "adverbe"], "verbe": ["nom-commun", "adj-qual", "adverbe"],
  "adverbe": ["adj-qual", "prep", "conj-coord"], "prep": ["adverbe", "conj-sub", "conj-coord"],
  "conj-coord": ["conj-sub", "prep", "adverbe"], "conj-sub": ["conj-coord", "prep", "adverbe"],
  "interj": ["adverbe", "nom-commun", "det-excl"]
};
const VOISINS_GROUPE = {
  "gn": ["gnp", "prop", "nom-propre"], "gnp": ["gn", "gip", "gpp"], "gip": ["gnp", "infinitif", "prop"],
  "gpp": ["gnp", "pronom-pers", "gn"], "gadj": ["gn", "gnp", "adj-qual"], "prop": ["gnp", "gn", "gip"],
  "infinitif": ["gip", "gn", "prop"], "nom-propre": ["gn", "pronom-pers", "gnp"], "nom-commun": ["gn", "adj-qual", "nom-propre"],
  "pronom-pers": ["gn", "gpp", "nom-propre"], "pronom-dem": ["pronom-pers", "det-dem", "gn"],
  "adj-qual": ["gadj", "adverbe", "nom-commun"], "adverbe": ["adj-qual", "gadj", "gnp"]
};
const VOISINS_FONCTION = {
  "gs": ["cdv", "attr", "cvp"], "cdv": ["civ", "gs", "cc"], "civ": ["cdv", "cc", "cnom"], "attr": ["cdv", "epi", "cvp"],
  "cvp": ["cc", "civ", "gs"], "cvi": ["gs", "cdv", "cpres"], "cpres": ["cvi", "cdv", "gs"], "cc": ["cdv", "civ", "cnom"],
  "epi": ["attr", "appo", "cnom"], "appo": ["epi", "cnom", "gs"], "cnom": ["civ", "cc", "cadj"],
  "cadj": ["cnom", "civ", "cadv"], "cadv": ["cadj", "cc", "cnom"]
};

/* ---------- les pièges : ce qu'on dit quand on confond a et b (dans un sens ou dans l'autre) ---------- */
const PIEGES = {};
function piege(a, b, txt) { PIEGES[[a, b].sort().join("|")] = txt; }
piege("det-num", "adj-card", "La place du portier est-elle déjà prise (les, ces) ? Oui → adjectif. Non, il est seul devant le nom → déterminant.");
piege("det-indef", "adj-indef", "La place du portier est-elle déjà prise (les, ces) ? Oui → adjectif. Non, il est seul devant le nom → déterminant.");
piege("adj-card", "adj-ord", "Combien ? → cardinal (quatre). Quel rang ? → ordinal (premier, deuxième) : il ORdonne.");
piege("det-num", "adj-ord", "« premier », « deuxième » donnent un rang : adjectif ordinal. Le déterminant numéral donne un nombre (quatre) et se met seul devant le nom.");
piege("det-excl", "det-interr", "Regarde la fin de la phrase : « ! » = exclamatif, « ? » = interrogatif.");
piege("det-dem", "pronom-dem", "Un nom derrière lui (parfois avec un adjectif entre) ? → déterminant (ce film). Aucun nom derrière ? → pronom (ceux-ci).");
piege("det-poss", "pronom-pers", "« mon, ton, son » sont toujours devant un nom (mon petit chat) → déterminant. Le pronom, lui, prend la place du nom.");
piege("det-article", "pronom-pers", "« le » devant un nom, même avec un adjectif entre (le chien, le gros lot) = déterminant. « le » devant un verbe = pronom (je le caresse).");
piege("conj-coord", "conj-sub", "Ornicar (mais, ou, et, donc, or, ni, car) = coordination. Un « QU » (que, quand, lorsque, puisque…) = subordination.");
piege("prep", "conj-sub", "Après une préposition : un nom ou un infinitif (avant le repas). Après une conjonction de subordination : une phrase avec un verbe conjugué (quand le chat est parti).");
piege("prep", "adverbe", "La préposition a toujours un groupe juste derrière elle (chez mes parents). L’adverbe peut rester seul (elle viendra demain).");
piege("adverbe", "adj-qual", "Mets la phrase au pluriel ou au féminin : l’adjectif change (content → contents), l’adverbe jamais (très).");
piege("interj", "adverbe", "L’interjection est un cri qui tient tout seul, souvent avec « ! ».");
piege("nom-commun", "nom-propre", "Une majuscule et un seul au monde (Bruxelles) → nom propre.");
piege("verbe", "nom-commun", "Essaie de le conjuguer (je…, nous…). Si ça marche, c’est un verbe.");
piege("adj-qual", "nom-commun", "Mets « un » devant : « un féroce » ne veut rien dire → ce n’est pas un nom.");
piege("gn", "gnp", "Y a-t-il une préposition (à, de, par, pour, dans…) au début ? Oui → GNP. Non → GN. Attention : « du », « des » devant un nom sont des déterminants (des feuilles = GN).");
piege("gnp", "gip", "Après la préposition : un nom → GNP ; un verbe à l’infinitif → GIP.");
piege("gnp", "gpp", "Après la préposition : un nom → GNP ; un pronom (les siens, toi) → GPP.");
piege("prop", "gnp", "Le groupe démarre-t-il sur que, quand, ce que, quiconque… avec un verbe conjugué ? → proposition, même avec « par » ou « à » devant.");
piege("prop", "gn", "Le groupe démarre sur que, quand, quiconque… avec un verbe conjugué → proposition. Mais « la fille qui aimait… » est un GN : son chef est un nom.");
piege("prop", "gip", "Un verbe conjugué (tu participes, tu rentres) → proposition. Un infinitif (partir, se rendre) → GIP.");
piege("gip", "infinitif", "Un infinitif seul → verbe à l’infinitif (parler). Avec une préposition devant → GIP (à se rendre).");
piege("gadj", "gn", "Le chef du groupe est un adjectif (fier, contente) → groupe adjectival.");
piege("nom-propre", "gn", "Un seul mot avec majuscule, sans déterminant → nom propre. Avec un déterminant → GN.");
piege("pronom-pers", "gn", "Un seul petit mot qui remplace un nom (ils, vous, toi) → pronom personnel.");
piege("cdv", "civ", "Rien entre le verbe et lui → CDV (je regarde Paul, je LE regarde). Le verbe se construit avec « à » ou « de », ou c’est un pronom lui, leur, y → CIV (il pense à se rendre, il Y pense, il LUI vend).");
piege("cdv", "cc", "Essaie de le déplacer ET de l’enlever. La phrase devient bizarre → CDV. Elle tient → CC.");
piege("civ", "cc", "Le verbe se construit-il avec « à » (vendre à quelqu’un, penser à…) ? Remplace par lui, leur, ou y (= à cela) : il LUI vend → CIV. Un lieu ou un moment (dans la forêt, le matin) qui se déplace ET s’enlève → CC.");
piege("attr", "cdv", "Regarde le verbe : être, sembler, devenir, rester… → attribut (le verbe fait « = »). Un verbe d’action (regarder, aimer) → CDV.");
piege("attr", "cvp", "« par » ou « de » + celui qui fait l’action → complément du verbe passif. Une qualité du sujet → attribut.");
piege("attr", "epi", "L’épithète complète le nom directement (un chien féroce). L’attribut passe par le verbe être ou copule (le chien est féroce).");
piege("attr", "civ", "Le verbe est copule (avoir l’air, sembler…) : ce qui suit donne une qualité au sujet → attribut, même avec « de ».");
piege("attr", "cc", "Avec un verbe copule, ce groupe est indispensable : on ne peut pas l’enlever → attribut.");
piege("gs", "cvp", "Dans la phrase passive, le sujet subit l’action ; celui qui la fait est introduit par « par » ou « de ».");
piege("gs", "cdv", "Le sujet fait varier le verbe (« C’est … qui »). Le CDV ne change rien au verbe.");
piege("gs", "attr", "Fais le test « C’est … qui » : seul le sujet le réussit.");
piege("cvi", "gs", "Dans une phrase impersonnelle, le sujet est le « il » fantôme. Ce qui suit le verbe est son complément.");
piege("cvi", "cpres", "Voici, voilà, il y a, c’est → présentatif. Il faut, il s’agit, il suffit, il fait, il manque → verbe impersonnel.");
piege("cpres", "cdv", "Après voici, voilà, il y a, c’est → complément du présentatif.");
piege("cpres", "gs", "Après voici, voilà, il y a, c’est → complément du présentatif.");
piege("cvi", "cdv", "Le verbe est impersonnel (le « il » ne représente personne) → complément du verbe impersonnel.");
piege("cvp", "cc", "Un verbe passif (est réveillé, sera félicité) + « par » + celui qui fait l’action → complément du verbe passif.");
piege("cvp", "civ", "Un verbe passif (est réveillé, sera félicité) + « par » + celui qui fait l’action → complément du verbe passif.");
piege("epi", "appo", "Un adjectif qui complète le nom → épithète. Un nom qui est la même personne → apposition.");
piege("appo", "cnom", "Apposition : on peut mettre « = » (mon ami = Frédéric). Complément du nom : un détail sur le nom (le journal ≠ Anne Frank).");
piege("epi", "cnom", "Un adjectif seul → épithète. Un groupe avec « de », « en »… → complément du nom.");
piege("cnom", "cadj", "Quel mot complète-t-il ? Un nom → complément du nom. Un adjectif → complément de l’adjectif.");
piege("cadj", "cadv", "Le mot complété est-il un adjectif (difficile) ou un adverbe (loin) ?");
piege("cnom", "civ", "Il complète un nom (le livre de ma sœur), pas le verbe.");
piege("cnom", "cc", "Il complète un nom, il ne se promène pas dans la phrase.");
piege("cadv", "cc", "Il complète l’adverbe « loin », pas toute la phrase.");
piege("cadj", "civ", "Il complète l’adjectif (difficile), pas le verbe.");

/* ---------- exercices A : nature d'un MOT. [[ ]] = le mot à analyser ---------- */
const MOTS = [
  { id: "m1", t: "[[Quatre]] rennes refusent d’avancer.", r: "det-num", p: "« Quatre » est seul devant le nom « rennes » : c’est lui le portier. (cours)" },
  { id: "m2", t: "Les [[quatre]] rennes du père Noël refusent d’avancer.", r: "adj-card", p: "« Les » est déjà le portier : « quatre » n’est qu’un adjectif. Il dit combien → cardinal. (cours)" },
  { id: "m3", t: "Ces [[quatre]] alpinistes sont portés disparus.", r: "adj-card", p: "« Ces » occupe déjà la place du portier : « quatre » est l’adjectif numéral cardinal. (cours)" },
  { id: "m4", t: "La [[première]] page est déchirée.", r: "adj-ord", p: "« première » donne le rang : ORdinal, il ORdonne. (cours)" },
  { id: "m5", t: "C’est mon [[deuxième]] contrôle de la semaine.", r: "adj-ord", p: "« deuxième » donne le rang, pas une quantité." },
  { id: "m6", t: "[[Quelques]] notes suffiront.", r: "det-indef", p: "« Quelques » est seul devant « notes » : c’est le portier. (cours)" },
  { id: "m7", t: "Les [[quelques]] notes prises suffiront.", r: "adj-indef", p: "« Les » est déjà le portier : « quelques » est l’adjectif indéfini. (cours)" },
  { id: "m8", t: "[[Plusieurs]] élèves sont absents.", r: "det-indef", p: "Une quantité floue, seule devant le nom. (cours : plusieurs = dét. indéfini)" },
  { id: "m9", t: "[[Mon]] frère y pense souvent.", r: "det-poss", p: "« Mon » + le nom « frère » : il dit à qui. (cours)" },
  { id: "m10", t: "[[Ce]] film est génial.", r: "det-dem", p: "« Ce » + le nom « film » : il montre. (cours)" },
  { id: "m11", t: "[[Quel]] beau cadeau !", r: "det-excl", p: "La phrase finit par « ! »." },
  { id: "m12", t: "[[Quel]] livre préfères-tu ?", r: "det-interr", p: "La phrase finit par « ? »." },
  { id: "m13", t: "[[Le]] chien aboie.", r: "det-article", p: "« Le » juste devant le nom « chien » : l’article." },
  { id: "m14", t: "Un chien [[féroce]] garde la maison.", r: "adj-qual", p: "Il dit comment est le chien : une qualité. (cours)" },
  { id: "m15", t: "Pierre écoute de la musique : [[il]] adore ça.", r: "pronom-pers", p: "« il » remplace « Pierre ». (cours)" },
  { id: "m16", t: "Je prends [[ceux-ci]], pas ceux-là.", r: "pronom-dem", p: "Il montre, mais aucun nom ne le suit. (cours : pronoms démonstratifs)" },
  { id: "m17", t: "Nous [[courons]] vers la réussite.", r: "verbe", p: "Il se conjugue (je cours, nous courions) : verbe d’action. (cours)" },
  { id: "m18", t: "Ils [[semblent]] pressés.", r: "verbe", p: "Il se conjugue (il semblait) : verbe d’état. (cours)" },
  { id: "m19", t: "Nous sommes [[très]] contents.", r: "adverbe", p: "Au singulier : « je suis très content » : « très » ne change pas. Nuance d’intensité. (cours)" },
  { id: "m20", t: "Elle viendra [[demain]].", r: "adverbe", p: "Nuance de temps ; il ne change jamais. (cours)" },
  { id: "m21", t: "Il travaille [[sérieusement]].", r: "adverbe", p: "Nuance de manière. Beaucoup d’adverbes de manière finissent en -ment. (cours)" },
  { id: "m22", t: "Elle viendra [[peut-être]].", r: "adverbe", p: "Nuance de doute. (cours)" },
  { id: "m23", t: "J’habite [[chez]] mes parents.", r: "prep", p: "Le mot-pont devant le groupe « mes parents ». (cours)" },
  { id: "m24", t: "Le chat dort [[sous]] la table.", r: "prep", p: "Le mot-pont devant « la table ». (« … avec deux cents SOUS »)" },
  { id: "m25", t: "Elle part [[avec]] son amie.", r: "prep", p: "Le mot-pont devant « son amie ». (« … AVEC deux cents sous »)" },
  { id: "m26", t: "Il range ses affaires [[avant]] le repas.", r: "prep", p: "Derrière lui : un nom (le repas), pas un verbe conjugué. (cours : avant)" },
  { id: "m27", t: "Patrick [[et]] Bob sont amis de longue date.", r: "conj-coord", p: "« et » relie deux noms de même valeur. Ornicar ! (cours)" },
  { id: "m28", t: "Il pleut, [[donc]] je reste à la maison.", r: "conj-coord", p: "« Mais où est DONC Ornicar ? »" },
  { id: "m29", t: "Je voulais sortir, [[mais]] il pleuvait.", r: "conj-coord", p: "« MAIS où est donc Ornicar ? »" },
  { id: "m30", t: "[[Quand]] le chat est parti, les souris dansent.", r: "conj-sub", p: "« quand » accroche « le chat est parti » à « les souris dansent ». Il a son « QU ». (cours)" },
  { id: "m31", t: "Je reste à la maison [[parce qu’]]il pleut.", r: "conj-sub", p: "« parce que » : un « QU », et derrière une phrase avec un verbe conjugué (il pleut). (cours)" },
  { id: "m32", t: "Je pense [[que]] tu as raison.", r: "conj-sub", p: "« que » accroche « tu as raison » à « je pense ». (cours)" },
  { id: "m33", t: "[[Lorsque]] la cloche sonne, tout le monde sort.", r: "conj-sub", p: "« lorsque » : un « QU », et derrière un verbe conjugué (sonne). (cours)" },
  { id: "m34", t: "[[Aïe]] ! Je me suis fait mal.", r: "interj", p: "Un cri qui tient tout seul. (cours)" },
  { id: "m35", t: "[[Ouf]] ! Le contrôle est fini.", r: "interj", p: "Un cri de soulagement, tout seul avec « ! ». (cours)" },
  { id: "m36", t: "[[Bruxelles]] est la capitale de l’Europe.", r: "nom-propre", p: "Une majuscule, un seul au monde. (cours)" },
  { id: "m37", t: "La [[liberté]] est précieuse.", r: "nom-commun", p: "On dit « la liberté » : il désigne une idée. (cours)" },
  { id: "m38", t: "Il ressent un grand [[amour]] pour son chien.", r: "nom-commun", p: "« un amour » : il désigne un sentiment. (cours)" },
  { id: "m39", t: "Elle [[ramasse]] des feuilles.", r: "verbe", p: "Il se conjugue : elle ramassait, elle ramassera. (cours)" },
  { id: "m40", t: "Ils sont [[ici]].", r: "adverbe", p: "Nuance de lieu ; il ne change jamais. (cours)" },
  { id: "m41", t: "Je ne mange [[jamais]] de chou.", r: "adverbe", p: "« ne… jamais » : nuance de négation. (cours)" },
  { id: "m42", t: "Ces [[fleurs]] sont superbes.", r: "nom-commun", p: "« une fleur » : un nom, avec son portier « ces »." },
  { id: "m43", t: "Les [[trois]] premiers coureurs reçoivent une médaille.", r: "adj-card", p: "« Les » est le portier : « trois » est l’adjectif numéral cardinal (combien)." },
  { id: "m44", t: "[[Trois]] coureurs ont abandonné.", r: "det-num", p: "« Trois » est seul devant « coureurs » : c’est le portier." },
  { id: "m45", t: "Tu viens [[ou]] tu restes ?", r: "conj-coord", p: "« Mais OÙ est donc Ornicar ? » : « ou » relie deux propositions de même valeur." },
  { id: "m46", t: "Je [[vous]] remercie.", r: "pronom-pers", p: "« vous » est devant le verbe et remplace des personnes. (cours)" },
  { id: "m47", t: "Il habite [[près de]] la gare.", r: "prep", p: "Une préposition en deux mots : forme composée. (cours : près de)" },
  { id: "m48", t: "[[Zut]] ! J’ai oublié mon cahier.", r: "interj", p: "Un cri tout seul avec « ! ». (cours)" },
  { id: "m49", t: "[[Ces]] alpinistes sont portés disparus.", r: "det-dem", p: "« Ces » + le nom « alpinistes » : il montre." },
  { id: "m50", t: "Tu vois ce chien ? Je [[le]] caresse.", r: "pronom-pers", p: "« le » est devant un verbe : il remplace « ce chien »." }
];

/* ---------- exercices B, C, D : un GROUPE entre [ ] ; n = sa nature, f = sa fonction ---------- */
/* dn / df = mauvaises réponses imposées (sinon : les voisins) */
const GROUPES = [
  { id: "g1", t: "[Bruxelles] est la capitale de l’Europe.", n: "nom-propre", f: "gs", pn: "Un seul mot, avec une majuscule. (cours)", pf: "C’est Bruxelles qui est la capitale. (cours)" },
  { id: "g2", t: "[Les policiers] ont circulé toute la journée.", n: "gn", pn: "Le chef est le nom « policiers », avec son déterminant. (cours)", f: "gs", pf: "Ce sont les policiers qui ont circulé. Au singulier : le policier A circulé : il fait varier le verbe. (cours)" },
  { id: "g3", t: "[Ils] sont très célèbres.", n: "pronom-pers", pn: "Un petit mot qui remplace un nom. (cours)", f: "gs", pf: "Qui est-ce qui est célèbre ? Ils. Il fait varier le verbe : il EST, ils SONT. (cours)" },
  { id: "g4", t: "[Bavarder] est mon passe-temps favori.", n: "infinitif", pn: "Un verbe pas conjugué (-er). (cours)", f: "gs", pf: "Qu’est-ce qui est mon passe-temps ? Bavarder. (cours)" },
  { id: "g5", t: "[Que vous ayez des ennuis] ne m’étonne pas.", n: "prop", pn: "Un verbe conjugué dedans : « ayez ». (cours)", f: "gs", pf: "Qu’est-ce qui ne m’étonne pas ? Que vous ayez des ennuis. (cours)" },
  { id: "g6", t: "Je regarde [Paul].", n: "nom-propre", pn: "Un seul mot, une majuscule. (cours)", f: "cdv", pf: "Collé à « regarde », sans petit mot. « Je regarde » seul change le sens. Je LE regarde. (cours)" },
  { id: "g7", t: "J’aime [la vie].", n: "gn", pn: "Déterminant + nom, sans préposition. (cours)", f: "cdv", pf: "Collé au verbe, on ne peut ni le déplacer ni l’enlever. Je L’aime. (cours)" },
  { id: "g8", t: "Je [vous] remercie.", n: "pronom-pers", pn: "Un pronom qui remplace des personnes. (cours)", f: "cdv", pf: "Je remercie qui ? vous, sans petit mot. (cours)" },
  { id: "g9", t: "J’adore [parler].", n: "infinitif", pn: "Un verbe pas conjugué, sans préposition devant. (cours)", f: "cdv", pf: "J’adore quoi ? parler, sans petit mot. On ne peut pas l’enlever. (cours)" },
  { id: "g10", t: "Je veux [que tu viennes à cette fête].", n: "prop", pn: "Un verbe conjugué dedans : « viennes ». (cours)", f: "cdv", pf: "Je veux quoi ? que tu viennes : sans petit mot entre « veux » et lui. (cours)" },
  { id: "g11", t: "Il vend un ordinateur [à Pierre].", n: "gnp", pn: "« à » + le nom « Pierre ». (cours)", f: "civ", pf: "Vendre À quelqu’un : accroché au verbe par « à ». Il LUI vend un ordinateur. (cours)" },
  { id: "g12", t: "Il distribue des journaux [à ses amis].", n: "gnp", pn: "« à » + le GN « ses amis ». (cours)", f: "civ", pf: "Distribuer À quelqu’un : accroché au verbe par « à ». (cours)" },
  { id: "g13", t: "Mon frère [y] pense souvent.", n: "pronom-pers", pn: "« y » est un pronom personnel. (cours)", f: "civ", pf: "Penser À quelque chose : « y » est le CIV remplacé par un pronom. (cours)" },
  { id: "g14", t: "Les bandits pensent [à se rendre].", n: "gip", pn: "« à » + l’infinitif « se rendre ». (cours)", f: "civ", pf: "Penser À… : accroché au verbe par « à ». (cours)" },
  { id: "g15", t: "Il tient [à ce que tu participes au débat].", n: "prop", pn: "Un verbe conjugué dedans : « participes ». (cours)", f: "civ", pf: "Tenir À quelque chose : accroché au verbe par « à ». (cours)" },
  { id: "g16", t: "Ces fleurs sont [superbes].", n: "adj-qual", pn: "Une qualité, et il s’accorde (superbes au pluriel). (cours)", f: "attr", pf: "Verbe être : ces fleurs = superbes. Elles LE sont. (cours)" },
  { id: "g17", t: "Mon père est [dentiste].", n: "nom-commun", pn: "« un dentiste » : un nom. (cours)", f: "attr", pf: "Verbe être : mon père = dentiste. Il L’est. (cours)" },
  { id: "g18", t: "Jules Verne reste [mon écrivain préféré].", n: "gn", pn: "Le chef est le nom « écrivain ». (cours)", f: "attr", pf: "« rester » est un verbe copule : Jules Verne = mon écrivain préféré. (cours)" },
  { id: "g19", t: "Ce lion a l’air [de bonne composition].", n: "gnp", pn: "« de » + le GN « bonne composition ». (cours)", f: "attr", df: ["civ", "cnom", "cc"], pf: "« avoir l’air » est un verbe copule : ce lion = de bonne composition. (cours)" },
  { id: "g20", t: "Les animaux [le] deviennent.", n: "pronom-pers", pn: "« le » est devant un verbe : c’est un pronom. (cours)", f: "attr", df: ["cdv", "civ", "gs"], pf: "« devenir » est un verbe copule : « le » reprend l’attribut. Piège : ici, « le » n’est PAS un CDV. (cours)" },
  { id: "g21", t: "Cette revue est [bien].", n: "adverbe", pn: "« bien » ne change jamais : adverbe de manière. (cours)", f: "attr", df: ["cc", "cdv", "epi"], pf: "Verbe être : cette revue = bien. (cours)" },
  { id: "g22", t: "L’opinion commune était [que l’hiver serait rude].", n: "prop", pn: "Un verbe conjugué dedans : « serait ». (cours)", f: "attr", pf: "Verbe être : l’opinion = que l’hiver serait rude. (cours)" },
  { id: "g23", t: "Michel est réveillé [par un bruit épouvantable].", n: "gnp", pn: "« par » + le GN « un bruit épouvantable ». (cours)", f: "cvp", pf: "À l’actif : « Un bruit épouvantable réveille Michel » : il redevient sujet. (cours)" },
  { id: "g24", t: "Il sera félicité [par Sarah].", n: "gnp", pn: "« par » + le nom « Sarah ». (cours)", f: "cvp", pf: "Sarah fait l’action : à l’actif, « Sarah le félicitera ». (cours)" },
  { id: "g25", t: "Jean fut étourdi [par un terrible craquement].", n: "gnp", pn: "« par » + un GN. (cours)", f: "cvp", pf: "À l’actif : « Un terrible craquement étourdit Jean ». (cours)" },
  { id: "g26", t: "Il a été volé [par les siens].", n: "gpp", pn: "« par » + le pronom « les siens ». (cours)", f: "cvp", pf: "« Les siens » ont fait l’action : à l’actif, « Les siens l’ont volé ». (cours)" },
  { id: "g27", t: "Le gros lot sera remporté [par quiconque achètera des billets].", n: "prop", dn: ["gnp", "gn", "gip"], pn: "Un verbe conjugué dedans : « achètera ». Le « par » ne suffit pas à en faire un GNP. (cours)", f: "cvp", pf: "Verbe passif « sera remporté » + « par » + celui qui fait l’action. (cours)" },
  { id: "g28", t: "Il fait [un temps magnifique].", n: "gn", pn: "Le chef est le nom « temps ». (cours)", f: "cvi", pf: "« Il fait » (la météo) : le « il » ne représente personne → ce qui suit est son complément. (cours)" },
  { id: "g29", t: "Il s’agit [de ta vie].", n: "gnp", pn: "« de » + le GN « ta vie ». (cours)", f: "cvi", pf: "« s’agir » n’existe qu’avec « il » : verbe impersonnel. (cours)" },
  { id: "g30", t: "Il ne manque que [toi].", n: "pronom-pers", pn: "« toi » est un pronom personnel. (cours)", f: "cvi", pf: "« Il manque » : le « il » est fantôme, ce qui suit est son complément. (cours)" },
  { id: "g31", t: "Il suffit [que tu lui dises la vérité].", n: "prop", pn: "Un verbe conjugué dedans : « dises ». (cours)", f: "cvi", pf: "« Il suffit » : verbe impersonnel. (cours)" },
  { id: "g32", t: "Il est interdit [de prendre des photos].", n: "gip", pn: "« de » + l’infinitif « prendre ». (cours)", f: "cvi", pf: "« Il est interdit » : le « il » ne représente personne. (cours)" },
  { id: "g33", t: "Voilà [le professeur] !", n: "gn", pn: "Le chef est le nom « professeur ». (cours)", f: "cpres", pf: "« Voilà » est un présentatif : ce qui suit est son complément. (cours)" },
  { id: "g34", t: "C’est [à recommencer] !", n: "gip", pn: "« à » + l’infinitif « recommencer ». (cours)", f: "cpres", pf: "« C’est » est un présentatif. (cours)" },
  { id: "g35", t: "Il y a [ceux-ci ou ceux-là].", n: "pronom-dem", pn: "Deux pronoms démonstratifs reliés par « ou ». (cours)", f: "cpres", pf: "« Il y a » est un présentatif. (cours)" },
  { id: "g36", t: "C’est [que cela coûte cher].", n: "prop", pn: "Un verbe conjugué dedans : « coûte ». (cours)", f: "cpres", pf: "« C’est » est un présentatif. (cours)" },
  { id: "g37", t: "Il nourrit les poules [le matin].", n: "gn", pn: "Le chef est le nom « matin ». (cours)", f: "cc", pf: "« Le matin, il nourrit les poules » ✓ et « Il nourrit les poules » ✓ : déplaçable ET supprimable. (cours)" },
  { id: "g38", t: "[Pour relever la sauce], la ménagère utilise du poivre vert.", n: "gip", pn: "« pour » + l’infinitif « relever ». (cours)", f: "cc", pf: "Il peut se mettre au début, au milieu ou à la fin, et on peut l’enlever. (cours)" },
  { id: "g39", t: "[Quand le chat est parti], les souris dansent.", n: "prop", pn: "Un verbe conjugué dedans : « est parti ». (cours)", f: "cc", pf: "« Les souris dansent quand le chat est parti » ✓ et « Les souris dansent » ✓." },
  { id: "g40", t: "Nous partons [à la côte belge].", n: "gnp", pn: "« À » + le GN « la côte belge ». (cours)", f: null },
  { id: "g41", t: "[Avant de partir pour la mer], nous fermons les volets.", n: "gip", pn: "« avant de » + l’infinitif « partir ». (cours)", f: "cc", pf: "« Nous fermons les volets avant de partir » ✓ et « Nous fermons les volets » ✓." },
  { id: "g42", t: "[Fier de son résultat], il sourit.", n: "gadj", pn: "Le chef est l’adjectif « fier ». (cours)", f: null },
  { id: "g43", t: "Je n’aime pas [que tu rentres tard].", n: "prop", pn: "Un verbe conjugué dedans : « rentres ». (cours)", f: "cdv", pf: "Je n’aime pas quoi ? que tu rentres tard : sans petit mot." },
  { id: "g44", t: "[La plus belle avenue de la ville] est illuminée.", n: "gn", pn: "Le chef est le nom « avenue ». (cours)", f: "gs", pf: "C’est la plus belle avenue de la ville qui est illuminée." },
  { id: "g45", t: "Elle est [contente de sa note].", n: "gadj", pn: "Le chef est l’adjectif « contente ».", f: "attr", pf: "Verbe être : elle = contente de sa note. Elle L’est." },
  { id: "g46", t: "Nous partirons [après le repas].", n: "gnp", pn: "« après » + le GN « le repas ».", f: "cc", pf: "« Après le repas, nous partirons » ✓ et « Nous partirons » ✓." },
  { id: "g47", t: "Elle semble [heureuse].", n: "adj-qual", pn: "Une qualité, accordée au féminin.", f: "attr", pf: "« sembler » est un verbe copule : elle = heureuse." },
  { id: "g48", t: "Je mange [une pomme].", n: "gn", pn: "Déterminant + nom, sans préposition.", f: "cdv", pf: "Collé au verbe ; « Une pomme, je mange » ne marche pas. Je LA mange." },
  { id: "g49", t: "Il parle [à son voisin].", n: "gnp", pn: "« à » + le GN « son voisin ».", f: "civ", pf: "Parler À quelqu’un : accroché par « à ». Il LUI parle." },
  { id: "g50", t: "[Le chat] dort sur le canapé.", n: "gn", pn: "Déterminant + nom.", f: "gs", pf: "C’est le chat qui dort. Les chats DORMENT : il fait varier le verbe." },
  { id: "g51", t: "Elle range sa chambre [chaque samedi].", n: "gn", pn: "Le chef est le nom « samedi », avec son déterminant « chaque ».", f: "cc", pf: "« Chaque samedi, elle range sa chambre » ✓ et « Elle range sa chambre » ✓." },
  { id: "g52", t: "Un chien [féroce] garde la maison.", n: "adj-qual", pn: "Une qualité du chien. (cours)", f: "epi", pf: "Un adjectif collé au nom « chien », sans verbe être : épithète." },
  { id: "g53", t: "Elle porte une robe [rouge].", n: "adj-qual", pn: "Une qualité de la robe.", f: "epi", pf: "Un adjectif collé au nom « robe » : épithète." },
  { id: "g54", t: "Mon ami [Frédéric] arrive demain.", n: "nom-propre", pn: "Une majuscule, un seul au monde. (cours)", f: "appo", df: ["epi", "cnom", "cdv"], pf: "Frédéric = mon ami : c’est la même personne → apposition (liée). (cours)" },
  { id: "g55", t: "Ma voisine, [Léa], joue du piano.", n: "nom-propre", pn: "Un prénom : nom propre.", f: "appo", df: ["epi", "cnom", "cdv"], pf: "Léa = ma voisine, entre deux virgules → apposition détachée." },
  { id: "g56", t: "J’ai lu le journal [d’Anne Frank].", n: "gnp", pn: "« de » + le nom « Anne Frank ».", f: "cnom", pf: "Il complète le nom « journal ». Le journal ≠ Anne Frank : pas une apposition. (cours)" },
  { id: "g57", t: "Je lis le livre [de ma sœur].", n: "gnp", pn: "« de » + le GN « ma sœur ».", f: "cnom", pf: "Il complète le nom « livre »." },
  { id: "g58", t: "Ce problème est difficile [à résoudre].", n: "gip", pn: "« à » + l’infinitif « résoudre ».", f: "cadj", pf: "Il complète l’adjectif « difficile ». (cours : difficile à vivre)" },
  { id: "g59", t: "Il habite loin [de chez moi].", n: null, f: "cadv", pf: "Il complète l’adverbe « loin ». (cours : loin de chez moi)" },
  { id: "g60", t: "Il a choisi un exercice facile [à comprendre].", n: "gip", pn: "« à » + l’infinitif « comprendre ».", f: "cadj", pf: "Il complète l’adjectif « facile ». (cours : difficile à vivre)" },
  { id: "g61", t: "Il marche [dans la forêt].", n: "gnp", pn: "« dans » + le GN « la forêt ».", f: "cc", pf: "« marcher » n’a pas de CDV ni de CIV (cours) ; « Dans la forêt, il marche » ✓ et « Il marche » ✓ → CC." },
  { id: "g62", t: "[Mon frère] y pense souvent.", n: "gn", pn: "Déterminant + nom.", f: "gs", pf: "C’est mon frère qui y pense." }
];

/* ---------- la phrase arc-en-ciel : chaque mot a sa nature ---------- */
const ARC = [
  { titre: "Les 10 natures dans une seule phrase", mots: [
    ["Oh", "interj"], ["!", null], ["Mon", "det-poss"], ["petit", "adj-qual"], ["chat", "nom-commun"], ["dort", "verbe"],
    ["souvent", "adverbe"], ["sur", "prep"], ["le", "det-article"], ["canapé", "nom-commun"], [",", null], ["mais", "conj-coord"],
    ["il", "pronom-pers", "« il » remplace « mon petit chat »."], ["ronronne", "verbe"], ["quand", "conj-sub"],
    ["tu", "pronom-pers"], ["arrives", "verbe"], [".", null]] },
  { titre: "Les pièges du portier", mots: [
    ["Les", "det-article", "« Les » arrive le premier : c’est lui le portier."],
    ["quatre", "adj-card", "La place du portier est déjà prise par « Les » : « quatre » n’est qu’un adjectif (combien → cardinal)."],
    ["premiers", "adj-ord", "Le rang : ORdinal, il ORdonne."], ["élèves", "nom-commun"], ["ont reçu", "verbe", "« ont reçu » : le verbe recevoir conjugué (passé composé)."],
    ["quelques", "det-indef", "Seul devant « bonbons » : c’est le portier → déterminant indéfini."], ["bonbons", "nom-commun"], [".", null]] },
  { titre: "Le « le » qui change de nature", mots: [
    ["Quel", "det-excl", "La phrase finit par « ! » → exclamatif."], ["beau", "adj-qual"], ["cadeau", "nom-commun"], ["!", null],
    ["Je", "pronom-pers"], ["le", "pronom-pers", "« le » devant un VERBE : il remplace « cadeau » → pronom (pas un déterminant !)."],
    ["garde", "verbe"], ["dans", "prep"], ["le", "det-article", "« le » devant un NOM (tiroir) → déterminant article."], ["tiroir", "nom-commun"], [".", null]] }
];
