# Transformations et outils de contour

1. Sélectionnez un ou plusieurs objets compatibles sur le canevas ou dans Objets du modèle. Les opérations d’édition restent désactivées tant qu’il n’y a pas de sélection initiale.
2. Choisissez Déplacer (G), Faire pivoter (E) ou Redimensionner (S).
3. Faites glisser la poignée de transformation ou appuyez sur Tab pour saisir des valeurs numériques.
4. Appliquez avec Entrée, un clic droit ou Appliquer. Échap annule l’aperçu.

## Axes et pivot
Déplacer et Redimensionner acceptent des contraintes sur les axes X/Y. Pour un objet unique, choisissez les axes Local ou Global. La rangée d’icônes **Pivot** propose **Cadre englobant** (le centre des limites combinées), **Médiane** (la moyenne des centres des objets, à poids égal) et **Personnalisé**. Les pivots automatiques suivent la sélection de l’aperçu en cours. Cliquez sur Personnalisé ou appuyez sur V, puis cliquez pour placer un pivot personnalisé ; cliquer à nouveau sur Personnalisé ou appuyer sur V le repositionne. Survolez les icônes pour voir leur nom. Échap annule le placement et rétablit le mode de pivot précédent. Les pivots personnalisés restent fixes lorsque la sélection change. Choisissez Cadre englobant ou Médiane pour revenir au positionnement automatique. Changer de pivot conserve la géométrie en attente. Les nouvelles sessions d’outil commencent avec Cadre englobant. Alt ignore l’accrochage du pivot.

## Rotation
Le glissement fait pivoter par pas de 1°. Ctrl utilise 10°, Maj 5°, et Alt permet une rotation libre. Les angles numériques permettent une saisie exacte.

## Redimensionner
Faites glisser pour un redimensionnement proportionnel, utilisez une poignée d’axe pour redimensionner dans une seule direction, ou saisissez des facteurs X/Y indépendants. Un facteur de 1 conserve cette dimension. Cela étire aussi les dessins SVG importés : utilisez X avec Y à 1 pour ne modifier que la largeur, ou Y avec X à 1 pour ne modifier que la hauteur. La case de proportions de Propriétés règle séparément les champs Largeur et Hauteur.

Les transformations restent des aperçus jusqu’à leur application. Les outils s’ouvrent avec leurs cibles initiales confirmées. Cliquez sur le bouton **Sélectionner des objets** pour choisir de nouvelles cibles, puis sur **Confirmer la sélection**. Pendant le choix, les poignées de transformation, le placement du pivot et Appliquer sont désactivés ; l’aperçu reste visible. Sur le canevas, un simple clic ne sélectionne que cet objet et Maj+clic l’ajoute ou le retire. Un rappel apparaît sous Confirmer la sélection pendant le choix de plusieurs cibles. Les panneaux d’objets conservent les plages avec Maj+clic et la sélection individuelle avec Ctrl/⌘+clic. Retirer une cible abandonne ses modifications non appliquées tout en conservant les modifications en attente des autres cibles. Les objets nouvellement sélectionnés utilisent les réglages de transformation actuels ; Coins et Ajuster commencent sans modification sur les objets nouvellement sélectionnés. Annuler rétablit la sélection d’avant l’ouverture de l’outil. Appliquez ou annulez avant de modifier les Propriétés.

## Décalage

Sélectionnez un ou plusieurs contours et appuyez sur **O**, ou trouvez **Décalage** avec Rechercher (**F**). Saisissez une distance signée ou faites glisser le contour d’aperçu pour la définir. Faire glisser un aperçu met à jour le décalage de tous les objets sélectionnés de la même distance ; une fois relâché, l’aperçu reste affiché pour vérification. Choisissez des coins **Vifs** ou **Arrondis** ; Vifs est la valeur par défaut. Appliquer, Entrée ou un clic droit crée des copies de contour distinctes et sans remplissage en une seule étape d’annulation. Échap ou Annuler abandonne l’aperçu. Les objets d’origine et leurs coutures restent inchangés ; les nouveaux décalages sont sélectionnés après l’application.

Les distances positives agrandissent les contours fermés et les distances négatives les rétrécissent. Sur une ligne ou un tracé ouvert, une valeur positive place le décalage à gauche dans le sens du début vers la fin ; une valeur négative le place à droite. Les distances utilisent les unités choisies. Les lignes, tracés, courbes, rectangles, cercles, ellipses et arcs sont pris en charge. L’aperçu doit rester un contour valide. Si la distance produit un résultat effondré ou qui se chevauche, réduisez-la ou changez le style de coin avant d’appliquer.

Décalage n’est pas disponible lorsque la sélection contient du texte, des images, des indicateurs, des objets masqués ou verrouillés, ou des guides de couture seuls. Si un décalage vers l’intérieur s’effondre ou qu’un autre contour sélectionné ne peut pas être décalé, le panneau nomme l’objet en cause et Appliquer reste désactivé. Changez la distance ou le style de coin pour continuer.

Alt+molette ou les touches fléchées dans le champ de distance sautent le zéro lors du passage entre valeurs positives et négatives. Un zéro saisi reste non valide.

Le glissement suit Accrochage à la grille et Accrochage aux objets lorsqu’ils sont activés. Maintenez Alt pendant le glissement pour ignorer l’accrochage.

![Aperçu d’un décalage vers l’intérieur et réglages de distance](/manual/images/offset.png)

![Aperçu de redimensionnement avec facteurs d’échelle numériques et commandes de pivot](/manual/images/transforms.png)

![Dessin SVG redimensionné indépendamment selon X et Y](/manual/images/svg-resize.png)

## Rayons de coin individuels

Sélectionnez des rectangles ou des polygones fermés à côtés droits, puis choisissez Coins (B) à côté de Déplacer, Faire pivoter et Redimensionner. Faites glisser les points vers l’intérieur pour arrondir un coin. Faites glisser vers l’extérieur pour réduire le rayon à zéro, puis continuez vers l’extérieur pour créer un chanfrein droit. Faites glisser vers l’intérieur pour inverser la transition. Cliquez sur un point pour choisir Arrondi ou Chanfrein et saisir un rayon ou un retrait exact. Le retrait du chanfrein mesure des distances égales le long des deux bords adjacents. Changer de style conserve les extrémités de la coupe. Les commandes Style de tous les coins et Tous les coins sont disponibles dès l’ouverture de Coins et s’appliquent à chaque objet sélectionné. Avec des styles mixtes, choisissez Arrondi ou Chanfrein avant de saisir une cote. Cliquer sur un point ajoute les commandes du coin individuel sous les commandes groupées. Les rayons de coin affichés suivent les unités choisies ; la géométrie enregistrée conserve toute sa précision. Les valeurs utilisent des longueurs locales. En mode millimètres, les pas par défaut sont de 1 mm, 5 mm avec Maj et 10 mm avec Ctrl (Ctrl est prioritaire).

Alt applique le traitement et la cote actuels à tous les coins de la forme ciblée et se combine avec Maj ou Ctrl. Réglez plusieurs coins dans un même aperçu ; Entrée, un clic droit ou Appliquer valide le tout en une seule étape d’annulation. Échap ou Annuler abandonne l’aperçu. Les cotes de coin s’arrêtent aux longueurs de bord disponibles. Ctrl affiche les cotes en dehors de cet outil. Les tracés ouverts et les courbes n’ont pas de points de rayon.

![Retrait de chanfrein et commandes de coin](/manual/images/corner-chamfer.png)

![Rayon de coin individuel, points de coin, cotes des bords et saisie numérique exacte](/manual/images/corner-radii.png)

Les réglages des outils apparaissent à côté de la barre latérale. Faites défiler les panneaux longs pour atteindre les commandes supplémentaires.

## Ajuster

Ajuster ne modifie que les objets sélectionnés ; les contours visibles non sélectionnés fournissent tout de même des limites de croisement. Choisissez l’icône de ciseaux pour activer Ajuster, ou appuyez sur **K** lorsque le canevas a le focus. Choisissez les cibles avec Sélectionner des objets si nécessaire. L’icône reste mise en évidence tant qu’Ajuster est actif ; Échap retire la mise en évidence. Survolez un contour pour mettre en évidence la portion à retirer par un trait rose épais et un halo contrasté. Cliquez pour prévisualiser le retrait de cette portion entre des coins ou des croisements. Faites plusieurs coupes, puis utilisez Appliquer, Entrée ou un clic droit pour les enregistrer en une seule étape d’annulation. Annuler ou Échap abandonne toutes les coupes et quitte Ajuster. Les courbes, cercles, ellipses, arcs et coins arrondis peuvent aussi être ajustés. Les coupes s’arrêtent aux croisements, aux extrémités ouvertes ou aux coins vifs ; les points d’ancrage des Courbes et des Courbes à points de contrôle arrêtent aussi les coupes, y compris les points lisses. Pour les autres contours, les jonctions lisses et les raccords fermés n’arrêtent pas une coupe. Cliquer sur un cercle ou une ellipse isolé le supprime entièrement. Ajuster passe en Sélection ; Appliquer et Annuler laissent Sélection actif. Les courbes conservées restent modifiables ; les courbes interpolées deviennent des courbes à points de contrôle après l’ajustement. Pour déplacer, faire pivoter, redimensionner, appliquer une symétrie, séparer ou copier de telles portions au lieu de les retirer, utilisez [Sélection de segments](#selection/select-segments).

![Portion courbe mise en évidence pour l’ajustement entre des croisements](/manual/images/trim.png)

## Symétrie

Sélectionnez des objets et choisissez Symétrie (M), à côté de Redimensionner. Cliquez sur une ligne d’axe X, Y, +45° ou −45° sur le canevas pour refléter la sélection par rapport à celle-ci en passant par le pivot. Le survol met en évidence les axes et les bords droits sélectionnables. L’activation laisse la géométrie inchangée jusqu’à ce que vous cliquiez sur une cible. La fenêtre conserve la liste déroulante des axes Local/Global. X reflète par rapport à l’axe X, en inversant Y. Utilisez les axes Global/Local et le sélecteur de Pivot comme pour les autres transformations.

Cliquez sur un segment de contour droit pour utiliser sa droite support infinie. Les objets sélectionnés peuvent fournir le bord de référence. Les courbes ne peuvent pas fournir d’axe. Appliquer, Entrée ou un clic droit remplace la sélection en une seule étape d’annulation ; Annuler ou Échap abandonne l’aperçu.

## Aligner et répartir

Sélectionnez deux objets ou plus et appuyez sur **L**, ou choisissez **Aligner et répartir** avec Rechercher (**F**). Ajoutez-le aux favoris pour y accéder en un clic. **Par rapport à** définit sur quoi les objets s’alignent : les limites de la **Sélection** (par défaut), ou un objet de référence qui reste en place : **Premier sélectionné**, **Dernier sélectionné**, **Le plus grand** ou **Le plus petit**.

Le panneau comporte une colonne **Horizontal** et une colonne **Vertical**. Choisissez au plus un bouton dans chacune pour les combiner, par exemple centrer horizontalement tout en égalisant les écarts verticaux. Un autre bouton de la même colonne remplace ce choix ; le bouton sélectionné l’annule.

- **Aligner** aligne les bords gauches, les centres ou les bords droits, ou bien les bords supérieurs, les centres ou les bords inférieurs.
- **Répartir les centres** espace régulièrement les centres des objets. **Égaliser les écarts** rend égaux les espaces entre les objets. Les deux nécessitent trois objets ou plus et laissent en place les deux objets les plus à l’extérieur. Les écarts égaux gardent fixes les objets qui s’étendent le plus loin et ne sont pas disponibles lorsque les objets sont trop larges pour tenir côte à côte entre eux.
- **Écarts** définit comment **Égaliser les écarts** espace les objets. **Égal** partage l’espace existant entre les objets extérieurs. **Exact** place les objets à un **Écart** donné les uns des autres, dans leur ordre le long de l’axe ; zéro les met bout à bout. L’objet de référence reste en place, ou, par rapport à la sélection, l’objet qui commence en premier le long de l’axe. Les écarts exacts nécessitent deux objets ou plus et écartent aussi les objets qui se chevauchent.

L’aperçu est toujours calculé à partir des positions d’origine : changer un choix ou la référence ne s’appuie jamais sur un aperçu précédent. Les positions utilisent les axes du monde et les limites extérieures de chaque objet. Appliquer, Entrée sur le canevas ou un clic droit déplace les objets en une seule étape d’annulation. Annuler ou Échap abandonne l’aperçu, tout comme Annuler ou Rétablir lorsque le panneau est ouvert.

Un groupe sélectionné se déplace comme un seul objet, et les coutures suivent leur pièce. Les objets verrouillés ou masqués ne peuvent pas être alignés. Utilisez **Sélectionner des objets** pour changer les cibles ; les clics sur le canevas ne les changent pas tant que le panneau est ouvert. Aligner et répartir fonctionne aussi dans les onglets d’impression ; consultez [aligner et répartir les objets d’impression](#printing/align-and-distribute-print-objects).

![Panneau Aligner et répartir avec un aperçu horizontal et vertical combiné](/manual/images/align-distribute.png)

## Joindre

Joindre est toujours visible à côté des autres outils de sélection. Sélectionnez un objet compatible pour commencer, puis choisissez d’autres objets sur le canevas ou dans Objets du modèle. Joindre réunit des contours fermés, y compris des formes arrondies, des cercles, des ellipses et des courbes fermées. Les résultats peuvent contenir des trous et des parties séparées dans un même objet composé. Une jonction qui mélange des contours de découpe DXF et des calques de remplissage SVG purement visuels exige que le résultat forme une seule pièce d’un seul tenant. Pour les tracés droits ouverts, toute la sélection doit former un seul tracé sans embranchement avec des extrémités correspondantes. Le texte, les sélections mélangeant tracés ouverts et fermés, les contours qui se recoupent eux-mêmes, les objets verrouillés ou masqués et les objets ayant des coutures ou des reports de couture actifs ne sont pas pris en charge.

Choisissez Joindre ou appuyez sur **J** lorsque le canevas a le focus en mode Sélection pour ouvrir ses sélecteurs. Choisissez d’autres objets pour prévisualiser le résultat, puis utilisez Appliquer, Entrée sur le canevas ou un clic droit pour enregistrer une seule étape d’annulation. Annuler ou Échap rétablit les objets d’origine. L’objet sélectionné le plus en arrière est la cible initiale ; le résultat garde le nom et l’apparence de la cible. Les résultats de contours fermés sont des tracés composés avec des points d’ancrage et des poignées de courbe modifiables ; les tracés droits ouverts restent des polylignes.

Joindre peut aussi relier deux objets Courbe et Courbe à points de contrôle ou plus par des extrémités correspondantes. Sélectionnez uniquement des courbes formant une seule chaîne ouverte sans embranchement. Le résultat est une Courbe à points de contrôle qui conserve les segments existants et tout coin au niveau d’une jonction ; il ne les lisse pas. Les courbes peuvent être inversées automatiquement. Les croisements intérieurs ne sont pas des jonctions. Pour la jonction de tracés ouverts, les boucles fermées, les embranchements et les courbes mélangées à des objets droits ne sont pas pris en charge. Les courbes fermées, les cercles, les ellipses et les arcs formant un cercle complet peuvent en revanche participer à la réunion de contours fermés.

![Courbes reliées dans l’aperçu de Joindre, avec seulement Joindre mis en évidence et les commandes Appliquer/Annuler](/manual/images/merge.png)

## Soustraire, Intersection et Exclure

Ces outils apparaissent à côté de Joindre et agissent sur des contours fermés. Ils prennent en charge les courbes, les coins arrondis, les trous et les parties disjointes. Les tracés ouverts et les contours qui se recoupent eux-mêmes ne peuvent pas y participer. Retirez les coutures et les reports de couture actifs avant d’utiliser un objet source.

- **Soustraire** retire tous les autres objets sélectionnés de l’objet sélectionné le plus en arrière dans l’ordre de dessin.
- **Intersection** conserve la surface commune à tous les opérandes.
- **Exclure** conserve les surfaces couvertes par un nombre impair d’opérandes (ou exclusif).

Avec un seul objet sélectionné, choisissez Soustraire, puis utilisez **Sélectionner les objets à soustraire** pour choisir les objets de découpe en cliquant sur leur contour ou leur intérieur sur le canevas, ou sur leur nom dans le panneau des objets. Les objets de découpe apparaissent en rouge dans Objets du modèle. Les boutons de sélection affichent des nombres ; utilisez le canevas ou le panneau d’objets de droite pour modifier les objets sélectionnés. Cliquez de nouveau sur un objet de découpe choisi tant que son sélecteur est actif pour l’exclure. **Sélectionner la cible** vous permet de choisir une autre base ; la base précédente devient un opérande de plus. Le sélecteur actif utilise un fond et une bordure d’accentuation. Joindre, Soustraire, Intersection et Exclure affichent le rappel Maj+clic tant que leur sélecteur multi-objets est actif ; il est masqué pendant le choix de la cible unique. Les clics ordinaires basculent aussi les opérandes booléens. Cliquez de nouveau sur le bouton pour arrêter la sélection. L’aperçu reste visible et Appliquer reste disponible tant que les opérandes actuels sont valides. Choisir une cible active le sélecteur des autres objets. Choisir d’autres objets garde l’aperçu en direct visible. Les mêmes sélecteurs sont disponibles pour Joindre (y compris les tracés ouverts), Intersection et Exclure.

Examinez l’aperçu avant d’utiliser Appliquer, Entrée ou un clic droit. Un résultat vide valide est signalé explicitement : l’appliquer supprime tous les objets d’entrée. Les erreurs désactivent Appliquer. Annuler ou Échap rétablit les objets d’origine et la sélection. L’application consomme les opérandes et crée une seule étape d’annulation ; Annuler et Rétablir restaurent l’opération complète.

Tab et Maj+Tab passent d’une commande à l’autre. Entrée ou Espace active le bouton qui a le focus, y compris les boutons de sélection ; Entrée sur le canevas ou un clic droit applique un aperçu valide. Échap annule depuis le canevas, les options ou le panneau des objets. Appliquer et Annuler rendent le focus au canevas. Aucun nouveau raccourci global n’est ajouté ; Joindre conserve J.

Les résultats restent modifiables : faites glisser les points d’ancrage et les poignées de leurs contours, utilisez les transformations, Ajuster, Décalage, ou attachez une couture à un contour particulier. Des contours séparés ne forment jamais une rangée de couture continue. Les projets enregistrés et les exports d’impression conservent les trous.

![Aperçu de Soustraire avec un objet de découpe rouge et les commandes des opérandes](/manual/images/boolean-subtract.png)

Ajuster exige que chaque cible soit un contour compatible ; le texte, les indicateurs et les cotes ne peuvent pas être des cibles. Ligne de couture est désactivé lorsque seul du texte est sélectionné et reste disponible pour les contours compatibles dans une sélection mixte. Les sélections verrouillées gardent ces outils désactivés.

En mode pouces, les pas de distance des repères et des coins sont de 1/16 de pouce normalement, 1/4 de pouce avec Maj et 1 pouce avec Ctrl. Consultez [Cotes et accrochage](#measurements) pour la saisie des fractions. Les pas de rotation restent en degrés.


## Copier le long d’un tracé

Sélectionnez un objet et choisissez **Copier le long d’un tracé**. Utilisez **Sélectionner la source** et **Sélectionner le tracé** pour choisir des objets sur le canevas ou dans Objets du modèle. Le tracé peut être un tracé ouvert ou un contour fermé unique. Son début et sa direction enregistrés déterminent le placement ; positionnez la source par rapport à ce début avant d’appeler l’outil.

Choisissez **Espacement** pour des distances fixes ou **Nombre** pour un nombre de nouvelles copies. Le nombre exclut l’original et accepte des entiers de 1 à 1 000 ; l’espacement doit être d’au moins 0.01 mm. Les touches fléchées et Alt+molette respectent ces limites. Les tracés ouverts incluent l’extrémité en mode Nombre ; les contours fermés répartissent les copies tout autour de la boucle sans dupliquer le raccord. **Pivoter avec le tracé** fait pivoter chaque copie autour de son propre centre à mesure que le tracé s’incurve. Les centres des copies restent aux mêmes positions que l’option soit activée ou non ; le décalage de la source par rapport au début du tracé est conservé. Désactivez-la pour conserver l’orientation d’origine.

Examinez l’aperçu et choisissez **Appliquer**, appuyez sur Entrée sur le canevas, ou faites un clic droit. Échap ou **Annuler** abandonne l’aperçu. Appliquer crée une seule étape d’annulation et conserve la source et le tracé. Jusqu’à 1 000 copies sont prises en charge. Les copies conservent le style de la source et les coutures associées.

![Aperçu et réglages de Copier le long d’un tracé](/manual/images/copy-along-path.png)

## Réseau rectangulaire

Choisissez **Réseau rectangulaire** dans la recherche d’outils (**F**). Déplacez le pointeur pour prévisualiser la première direction, puis cliquez pour confirmer l’**extrémité 1**. X/Y contraignent cette direction. Le réseau commence avec huit éléments et une rangée. Les nombres incluent l’original.

**Étendue** mesure de l’original au dernier élément ; **Espacement** mesure entre des points correspondants d’éléments voisins. Modifier Nombre conserve l’étendue ou l’espacement choisi ; changer de mode conserve la disposition. Utilisez **Sélectionner l’extrémité 1** pour la repositionner.

Pour une seconde direction, choisissez **Sélectionner l’extrémité 2**, déplacez le pointeur et cliquez. Cela active une seconde répétition. La direction par défaut est perpendiculaire ; choisir une autre extrémité permet des grilles inclinées. Modifiez **Distance 2** et **Rangées** pour des valeurs exactes. Échap pendant le repositionnement rétablit le réseau confirmé.

![Commandes et aperçu du réseau rectangulaire](/manual/images/rectangular-array.png)

## Réseau circulaire

Choisissez **Réseau circulaire**, puis survolez le canevas pour prévisualiser des copies autour d’un **point central** candidat accroché. Cliquez pour confirmer le centre. Le motif initial contient huit éléments sur 360°. Déplacer le pointeur ensuite laisse le réseau stable. **Sélectionner le point central** ou **V** rouvre le placement ; Échap rétablit le centre précédent.

**Total** divise Degrés par Nombre, y compris pour les ouvertures partielles. Par exemple, 180° avec quatre éléments les place à 0°, 45°, 90° et 135°. **Espacement** définit l’angle entre les éléments. Changer de mode conserve la disposition. Les angles positifs tournent dans le sens horaire sur le canevas ; les angles négatifs inversent le sens. **Faire pivoter les copies** détermine si leur orientation pivote avec leur position. Un seul anneau est créé.

![Commandes et aperçu du réseau circulaire](/manual/images/radial-array.png)

Dans les deux outils, **Maj+molette sur le canevas** modifie Nombre, ou Rangées pendant le choix de l’extrémité 2. Alt+molette sur les champs numériques garde l’ajustement numérique habituel. Espace+glisser ou glisser avec le bouton du milieu fait défiler la vue, et Ctrl/⌘+molette zoome. Entrée ou un clic droit confirme un sélecteur de point actif ; un nouvel Entrée ou clic droit pendant la vérification, ou **Appliquer**, crée des copies indépendantes en une seule étape d’annulation. **Annuler** abandonne la session. Le sélecteur d’objets change les sources. Au plus 1 000 nouveaux placements sont autorisés.

Pendant le placement des points de l’un ou l’autre réseau, **Maj** accroche la direction depuis le centre de la sélection par pas de 45°. **X/Y** contraint un axe (appuyez à nouveau sur la même touche pour libérer) ; **Alt** ignore l’accrochage aux objets et à la grille tout en conservant ces contraintes de direction. Les changements de modificateurs mettent l’aperçu à jour sans bouger la souris. L’Aide de l’outil indique les raccourcis de l’étape en cours.

Entrée sur un bouton qui a le focus active ce bouton, y compris **Annuler** et les commandes de sélection de point. Entrée dans un champ numérique confirme un point en attente ou applique le réseau vérifié.
