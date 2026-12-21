# Cotes et accrochage

Le zoom et le choix des unités ne modifient jamais la taille physique de votre patron. Utilisez la saisie numérique pour des dimensions exactes et l’accrochage pour vous aligner sur des éléments existants.

## Saisir des dimensions exactes

Pendant la construction d’une forme, Tab entre dans les champs de dimension disponibles et sélectionne la valeur actuelle, de sorte que la saisie la remplace. Tapez une valeur et appuyez sur Entrée pour confirmer ; Échap revient au canevas. Tab et Maj+Tab parcourent les champs de construction vers l’avant et l’arrière, en revenant au début ou à la fin sans passer aux autres commandes de la page. Chaque champ qui reçoit le focus sélectionne sa valeur actuelle. Un champ unique garde le focus et sélectionne à nouveau sa valeur. Les champs de construction vides lèvent leur verrouillage. Les valeurs non valides ne sont pas validées. La hauteur des rectangles par trois points et des ellipses par le centre accepte des valeurs positives ou négatives non nulles : le signe choisit le côté des deux premiers points. Appuyez sur Entrée pour confirmer l’une ou l’autre direction.

![Saisie d’une largeur et d’une hauteur exactes pendant la construction d’un rectangle](/manual/images/construction-dimensions.png)

Maintenez Ctrl pour afficher la longueur des bords sélectionnés. Cliquez sur une cote pour la modifier, ou utilisez Tab lorsque les champs sont visibles. Les côtés d’un rectangle simple représentent sa largeur et sa hauteur : si cette valeur est [liée à une variable](#measurements/reuse-values-with-variables), son étiquette affiche la formule avec le résultat en dessous, et y saisir `{name}` la lie. Tab et Maj+Tab parcourent les cotes. Si un champ est hors de la vue, le canevas défile pour l’afficher tandis que les commandes restent en place. Entrée applique la modification ; Échap quitte le champ.

![Canevas défilé pour afficher un champ de cote hors de l’écran](/manual/images/offscreen-measurement-focus.png)

Choisissez les unités dans les Paramètres. Les champs en pouces acceptent les valeurs décimales (`1.375`), les fractions (`3/8`) et les fractions mixtes (`1 3/8`), y compris les coordonnées négatives (`-1 3/8`). Les étiquettes en fractions sont arrondies au 1/64 de pouce le plus proche et affichent ≈ lorsqu’elles sont approchées. Donnez le focus à un champ de dimension pour voir sa valeur décimale exacte ; le quitter sans modification conserve la cote enregistrée. Les aires utilisent des pouces carrés décimaux. Les angles et les facteurs de redimensionnement gardent leurs unités. Le réglage s’applique aux propriétés, aux dimensions de construction, aux transformations, aux coutures, aux repères, aux règles, aux coordonnées et aux objets de cote. Le texte libre n’est pas modifié.

En mode pouces, les réglages des repères et des coins utilisent des pas de 1/16 de pouce normalement, 1/4 de pouce avec Maj et 1 pouce avec Ctrl. Alt garde son comportement habituel de placement libre ou de tous les coins. Les pas de rotation restent en degrés.

## Calculer des valeurs dans les champs numériques

Chaque champ numérique accepte `+`, `-`, `*`, `/`, les parenthèses, les nombres négatifs et la notation scientifique, comme `(10+5)*2` ou `1e-3`. La multiplication et la division sont prioritaires sur l’addition et la soustraction. Les valeurs se mettent à jour en direct dès que l’expression est valide ; l’expression reste visible pendant la saisie. Entrée ou la sortie du champ utilise le résultat, selon le comportement de validation habituel du champ. Tab parcourt toujours les champs de construction ; Entrée confirme une cote de construction ou la modification d’un bord sélectionné.

Les formules de longueur utilisent l’unité actuelle du champ : `(2+1)/2` signifie 1.5 mm en mode millimètres et 1.5 pouce en mode pouces. Les fractions de pouce mixtes restent prises en charge : `(1 1/2)*2` donne 3 pouces. Les formules peuvent aussi utiliser des [variables du projet](#measurements/reuse-values-with-variables) écrites sous la forme `{name}`. Les suffixes d’unité et les fonctions ne sont pas pris en charge. Les nombres d’éléments exigent toujours des entiers, et chaque champ conserve ses limites.

Les formules incomplètes, la division par zéro et les résultats hors limites ne modifient pas la dernière géométrie valide. Les saisies d’outil non valides bloquent la confirmation jusqu’à ce qu’elles soient corrigées ou abandonnées. Quitter un champ de propriété ou de paramètre abandonne un brouillon non valide. Échap garde le comportement d’annulation habituel du champ. Alt+molette ajuste le résultat calculé et remplace la formule par un nombre ; les brouillons non valides sont ignorés.

Les valeurs affichées et modifiables masquent les imprécisions de calcul en virgule flottante. L’arrondi d’affichage ne modifie jamais la géométrie enregistrée, et donner le focus à un champ sans le modifier conserve sa précision enregistrée. Les formules composées uniquement de nombres sont une saisie temporaire : c’est le nombre calculé qui est enregistré.

![Une formule saisie dans le pas de la grille](/manual/images/numeric-formula.png)

## Réutiliser des valeurs avec des variables

Les variables sont des valeurs nommées enregistrées avec le projet, comme la largeur d’une carte ou l’épaisseur du cuir. Cliquez sur **Variables** dans le pied de page pour les créer et les modifier. Tapez un nom et une valeur dans la ligne vide du bas : dès que les deux sont valides, la ligne devient une variable et une nouvelle ligne vide apparaît en dessous. Entrée passe du nom à sa valeur et de la valeur à la ligne suivante. Les noms utilisent des lettres, des chiffres et des tirets bas, commencent par une lettre ou un tiret bas, et respectent la casse. Un changement de nom s’applique lorsque vous appuyez sur Entrée ou quittez la ligne, et met à jour tout ce qui utilise la variable. Le pied de page indique le nombre de variables du projet.

Une variable peut être utilisée de deux façons :

- `{name}` **lie** la valeur : elle suit les modifications ultérieures de la variable, par exemple `{card_w} + 2*{t}` dans Largeur ou `poche {marque}` comme nom d’objet.
- `{=name}` **copie la valeur actuelle une seule fois** : `{=card_w}` est inscrite comme nombre, et comme texte dans les noms et les étiquettes, de sorte que les modifications ultérieures de la variable ne l’affectent pas.

Vous pouvez combiner les deux, comme `{card_w} + {=t}` : la largeur suit alors `card_w`, tandis que `t` est inscrite comme son nombre actuel. Taper `{` ou `{=` affiche sous le champ les variables correspondantes : les champs numériques listent les variables numériques, tandis que les noms, les étiquettes et les valeurs de variables les listent toutes. Dans les champs qui ne peuvent pas rester liés, la liste insère `{=name}`. Continuez à taper pour affiner la liste, appuyez sur Flèche bas ou Flèche haut pour mettre une variable en évidence, puis sur Entrée ou Tab pour l’insérer, ou cliquez dessus. Tab insère aussi l’unique correspondance restante. Échap ferme la liste. Entrée sans variable mise en évidence confirme le champ comme d’habitude.

La valeur détermine le type de variable :

- Un nombre ou une formule, comme `86`, `3 1/2` ou `{card_w} - 2*{t}`, est un **nombre**. Une formule affiche son résultat en dessous. Elle ne peut pas faire référence à elle-même, directement ou par l’intermédiaire d’autres variables. Une formule contenant un nom inconnu, comme `{card_ww} + 2`, est signalée comme une erreur.
- Tout le reste, comme `Acme` ou `Carte 2`, est du **texte** et porte la mention *texte*. Les variables de texte remplissent `{name}` dans les noms d’objets, les noms de groupe et les étiquettes de texte. Une valeur de texte peut combiner d’autres variables, comme `{marque} {modele}` ou `Pièce {n}` ; écrivez `{{` et `}}` pour des accolades littérales. Les variables ne peuvent pas se référencer mutuellement en boucle.

Les variables numériques sont de simples nombres sans unité. Un champ les lit dans sa propre unité : `{card_w}` avec la valeur `86` signifie 86 mm en mode millimètres et 86 pouces en mode pouces. Changer d’unité ne convertit pas les variables ; la barre d’état avertit lorsque le projet contient des variables numériques. Les champs déjà liés à une variable gardent leur taille, car chaque lien mémorise l’unité dans laquelle il a été saisi. Donner le focus à un tel champ affiche sa formule avec cette unité à côté, comme `in`.

Les modifications s’appliquent pendant la saisie. Une valeur non valide est signalée et ne modifie pas le projet ; quitter la ligne conserve la dernière valeur valide. Les modifications dans une même ligne forment une seule étape d’annulation, et Échap rétablit la ligne telle qu’elle était avant le début de la modification. Les touches fléchées et Alt+molette font varier les valeurs numériques ; les valeurs de texte ne varient pas.

### Valeurs liées

Saisir une variable **lie** la valeur, et une modification ultérieure de la variable la met à jour :

- **Propriétés :** une icône de lien apparaît à côté du libellé du champ ; le survol du champ affiche la formule, et lui donner le focus permet de modifier la formule. La liaison est possible pour la position, la taille, le rayon, l’ouverture, la rotation, l’épaisseur du contour, la taille des flèches et des indicateurs, la taille de police, l’interligne, ainsi que les sections et le décalage des cotes.
- **Champs de construction :** Largeur, Hauteur, Rayon, Diamètre, Ouverture et Décalage sont liés à la propriété correspondante du nouvel objet, comme la largeur d’un rectangle ou d’une ellipse ou l’ouverture d’un arc. Si l’objet terminé n’a pas cette propriété, la barre d’état indique que la valeur a été utilisée une seule fois.
- **Longueurs des bords (Ctrl) :** les côtés d’un rectangle simple lient sa largeur ou sa hauteur et affichent la formule lorsque vous les modifiez.
- **Noms et étiquettes :** `{name}` affiche toujours la valeur actuelle. Les listes, le canevas, les aperçus et la sortie d’impression affichent la valeur ; la modification affiche de nouveau `{name}`. Écrivez `{{` et `}}` pour des accolades littérales. Un `{name}` inconnu reste tel que saisi, et le champ de nom le signale. Les cadres d’étiquette s’ajustent au texte affiché.

Lorsque vous modifiez une variable, toutes les valeurs liées sont mises à jour ; la modification et tous les objets mis à jour forment une seule étape d’annulation. Une taille d’image liée ne conserve ses proportions que si le verrouillage des proportions était actif au moment de la liaison. Une courbe peut lier sa largeur ou sa hauteur, ou sa rotation, mais pas les deux. Les étiquettes conservent une position liée lorsque leur texte ou leur taille change. Si une nouvelle valeur ne convient pas à un champ lié, par exemple une largeur inférieure à 0.001 mm, la modification est refusée et le message nomme l’objet et le champ. Les objets liés doivent être déverrouillés pour qu’une modification de variable puisse les mettre à jour.

Un lien prend fin lorsque vous tapez un nombre simple, utilisez Alt+molette ou les touches fléchées sur le champ, ou modifiez directement cette propriété, par exemple en faisant glisser, en redimensionnant ou en déplaçant l’objet. La barre d’état indique quel champ a été délié. Annuler rétablit le lien.

Certains champs ne peuvent pas rester liés : la Longueur et la Direction des segments de tracé pendant le dessin, les longueurs de bords autres que les côtés d’un rectangle simple, les coordonnées des sommets, l’opacité, les valeurs des outils comme les valeurs de déplacement, de rotation, d’échelle, de décalage et de réseau, les champs de couture, le pas de la grille, ainsi que le déplacement et la rotation dans l’impression. Utilisez-y `{=name}` ; un `{name}` lié est refusé avec un message qui suggère `{=name}`. Les champs des mises en page d’impression fonctionnent de la même façon. Les champs de format de page et de marge d’impression n’acceptent pas de variables.

Supprimez une variable avec le × au bout de sa ligne. La suppression d’une variable utilisée demande une confirmation : **Supprimer et conserver les valeurs** conserve chaque champ lié à sa valeur actuelle, remplace les formules des autres variables par leur résultat et inscrit le texte actuel dans les noms et les étiquettes.

Utilisez le bouton d’épingle pour garder Variables ouvert pendant que vous travaillez dans Propriétés ou sur le canevas ; les raccourcis clavier et Tab vers les champs de construction continuent de fonctionner. Cliquez à nouveau sur **Variables** pour le fermer. Tant qu’un outil comme Déplacer, la couture ou un réseau est actif, Variables est en pause : appliquez ou annulez d’abord l’outil. Une modification de variable est enregistrée dès que vous quittez sa ligne, de sorte qu’un outil choisi ensuite part des nouvelles valeurs.

Les copies des mises en page d’impression sont des placements : leurs étiquettes affichent les valeurs actuelles des variables, mais leur géométrie ne suit pas les variables. Dans les champs des mises en page d’impression, utilisez `{=name}`.

![Variables ouvert à côté d’un champ Largeur lié](/manual/images/variables.png)

## Aligner des objets avec l’accrochage

Accrochage à la grille et Accrochage aux objets sont des commandes indépendantes du pied de page. Accrochage aux objets est activé par défaut et mémorise votre préférence. Il accroche aux caractéristiques exactes des objets comme les coins, les extrémités, les milieux et les centres, et aligne aussi les points sur les bords englobants selon les axes du monde ainsi que sur les centres horizontaux et verticaux des autres objets. L’objet de référence est mis en évidence par un contour contrasté. Les guides en pointillés s’arrêtent aux limites de l’objet de référence alignées sur les axes du monde ; l’alignement sur un centre affiche l’axe horizontal ou vertical correspondant. L’accrochage au point central de l’objet met en évidence les deux axes. Des étiquettes indiquent l’alignement et l’objet de référence. Les caractéristiques exactes des objets sont prioritaires sur l’alignement, suivies de l’accrochage à la grille. Le pas de la grille se trouve dans les Paramètres. Maintenez Alt pour ignorer l’accrochage de position pendant le dessin, le déplacement ou le placement d’un pivot.

Propriétés présente les positions, les dimensions, les rayons des cercles et des arcs, la rotation et les sommets des tracés. Les rayons de formes ayant subi une transformation affine, marqués local, se rapportent aux dimensions locales de la forme. Modifiez les rayons de coin avec l’[outil Coins](#transforms), à l’aide de ses champs de rayon de coin et de tous les coins. Les champs de rayon de coin ne sont pas affichés dans Propriétés.

Accrochage aux objets propose aussi la position moyenne de tous les coins d’un polygone comme point central. Les polygones arrondis utilisent leurs coins d’origine. L’accrochage au point central affiche les deux axes lorsque Accrochage aux objets est activé.

![Les deux axes centraux mis en évidence sur le rectangle de référence](/manual/images/smart-snapping.png)

Maj contraint les rectangles par coins ou par le centre ainsi que les ellipses et polygones par cadre à une largeur et une hauteur égales. Il accroche à 45° la direction des cercles par le centre ou par diamètre, des polygones par le centre, du premier rayon des ellipses par le centre et de l’extrémité des arcs par trois points. Les courbes accrochent à 45° la direction des points d’ancrage et des poignées de contrôle. Les arcs par le centre accrochent à 45° la direction de départ et l’ouverture. Les cotes saisies sont prioritaires. Maj+molette modifie toujours le nombre de côtés des polygones.

Pour les rectangles par coins et par le centre, maintenir Maj avec un côté saisi règle les deux côtés sur cette valeur. Deux côtés saisis gardent leurs valeurs, même si elles diffèrent. Appuyer sur Maj ou la relâcher met immédiatement l’aperçu à jour. Les dimensions d’un rectangle par le centre sont la largeur et la hauteur totales.

Les cotes des bords suivent l’angle du bord avec un écart visible. La largeur et la hauteur d’un rectangle par le centre restent séparées, y compris juste après le placement du centre.

![Cotes séparées d’un rectangle par le centre](/manual/images/center-rectangle-measurements.png)

## Créer et déplacer des repères

Activez les Règles des axes dans les Paramètres. Faites glisser depuis la règle du haut pour un repère horizontal ou depuis la règle de gauche pour un repère vertical. Avec Sélection, faites glisser un repère pour le déplacer ; déposez-le sur une règle pour le supprimer. Les repères sont enregistrés avec le projet et peuvent être annulés et rétablis. En mode millimètres, le placement se fait par pas de 1 mm, 10 mm avec Ctrl et 5 mm avec Maj (Ctrl est prioritaire). Lorsque Accrochage aux objets est activé, les caractéristiques exactes des objets sont prioritaires sur l’alignement, suivies de ces pas. Alt ignore à la fois l’accrochage et les pas. Accrochage aux objets fait des repères des cibles d’alignement. Échap annule le glissement d’un repère.

La coordonnée du repère s’affiche à côté du pointeur pendant le glissement et reste à l’intérieur de la zone de dessin.

Pendant le glissement d’un repère, l’accrochage aux objets met en évidence la forme de référence et affiche l’alignement et le nom de l’objet à côté de la coordonnée, par exemple « Centre horizontal · Rectangle 1 ». Alt efface ces indications tout en ignorant l’accrochage.

![Indications d’alignement d’un repère](/manual/images/guideline-snapping.png)

Les pas des repères se mettent à jour lorsque les modificateurs changent sans que le pointeur bouge, y compris lorsqu’un outil de dessin est sélectionné.

## Cotes persistantes

Choisissez **Cote** (l’icône de règle) sous Texte dans la barre d’outils, ou appuyez sur **D** lorsque le canevas a le focus. Cliquez sur le point A puis sur le point B, ou faites glisser de A vers B et relâchez. Déplacez ensuite le pointeur perpendiculairement à A–B et cliquez une troisième fois pour placer la ligne de cote. L’aperçu affiche la distance directe A–B dans les unités choisies, avec des pointes de flèche pleines et des lignes d’attache allant jusqu’aux points mesurés. La ligne de cote peut se placer d’un côté ou de l’autre des extrémités. Pour les cotes courtes, les pointes de flèche se placent à l’extérieur des extrémités et l’étiquette au-dessus de la ligne pour rester lisibles.

Après avoir choisi B, appuyez sur Tab pour saisir un **Décalage** signé dans les unités choisies. Une valeur positive place la ligne de cote à gauche de la direction de A vers B ; une valeur négative la place de l’autre côté. Entrée confirme le placement, ou cliquez sur le canevas pour la placer avec le décalage saisi. Vider le champ rend le contrôle au pointeur. Échap ou un changement d’outil annule une cote inachevée. L’outil reste actif après le placement pour une autre cote.

Avec Sélection, sélectionnez l’annotation par son étiquette ou ses traits. Propriétés propose **Décalage**, la **Distance** en lecture seule (toutes deux dans les unités choisies) et la position des extrémités sous **Coordonnées des sommets**. Déplacez-la, faites-la pivoter, appliquez-lui une symétrie, redimensionnez-la, dupliquez-la, masquez-la, verrouillez-la ou supprimez-la comme les autres objets. Annuler supprime une cote terminée en une seule étape. Les cotes sont enregistrées avec le projet et récupérées après un rechargement. Leurs extrémités restent là où elles ont été placées, même si les objets utilisés pour l’accrochage changent. Les cotes n’acceptent ni les coutures ni l’édition de tracé.

Pour écarter temporairement les cotes, appuyez sur **Maj+M** lorsque le canevas a le focus. Toutes les cotes disparaissent du canevas du Modèle et ne peuvent plus y être sélectionnées ni servir à l’accrochage jusqu’à ce que vous appuyiez de nouveau sur Maj+M ou cliquiez sur **Afficher** à côté de la mention **Cotes masquées** dans le pied de page. Cela ne modifie que la vue : l’icône d’œil de chaque cote reste inchangée, rien n’est ajouté à l’historique d’annulation, le projet n’est pas modifié, et les cotes réapparaissent après un rechargement.

![Cote persistante avec pointes de flèche et propriétés de décalage](/manual/images/persistent-measurement.png)

## Aire et apparence

Sélectionnez une forme fermée pour voir son **Aire (mm² ou in²)** en lecture seule dans Propriétés, affichée avec deux décimales. La mesure suit les coins arrondis, les courbes et les transformations, et se met à jour après les modifications et les annulations ou rétablissements. Le zoom n’affecte pas l’aire. Les tracés ouverts, le texte et les sélections multiples n’affichent pas d’aire.

Les formes fermées proposent aussi **Couleur de remplissage** et **Opacité du remplissage (%)** côte à côte dans Propriétés. L’opacité va de 0 % (transparent) à 100 %. Ces réglages n’affectent que l’intérieur.

Les formes fermées proposent une liste **Type de remplissage** : **Uni**, **Parage** (lignes obliques sur toute la longueur), **Encollage** (vagues) et **Évidement** (lignes diagonales croisées sur toute la longueur). Les marquages se superposent au remplissage et ignorent l’opacité du remplissage. **Couleur du contour** et **Opacité du contour (%)** règlent à la fois les contours et les marquages. L’espacement des motifs est fixé en millimètres. Les commandes de contour s’appliquent aussi aux tracés ouverts, au texte et aux cotes.

Les tracés et les formes proposent aussi une liste **Style du contour** sous **Épaisseur du contour (mm)** : **Plein** (par défaut), **Tirets** ou **Pointillés**. Les tirets mesurent 3 mm avec des espaces de 1.5 mm et les points sont espacés de 1 mm ; les deux s’agrandissent proportionnellement pour les contours plus épais que 0.35 mm, et le zoom ne les modifie pas. Le style s’applique au contour sur le canevas et dans l’export d’impression ; les marquages de remplissage, les points de couture et les lignes de découpe DXF restent pleins. Le texte, les images, les cotes et les indicateurs ne proposent pas cette liste.

### Sections de cote égales

Une cote commence avec une seule section. Maj+molette ou Flèche haut/bas modifie le nombre de 1 à 100 pendant le placement, y compris pendant le choix du décalage au troisième clic. Chaque section égale affiche sa propre distance et ses flèches. Le nombre est conservé pour les placements suivants ; Propriétés propose Sections et Décalage. Toutes les sections partagent le décalage et forment une seule annotation pour l’annulation, l’enregistrement et l’impression. Faire pivoter ou transformer une cote garde ses sections égales alignées sur la même ligne de cote. L’Aide de l’outil indique Flèche haut/bas et Maj+molette comme « Ajouter / retirer des sections égales » pendant tout le placement.
