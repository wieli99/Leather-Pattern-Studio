# Sélection et édition des courbes

Cliquez sur un bord pour ne sélectionner que cet objet, même s’il fait déjà partie d’une sélection multiple, ou faites glisser sur une zone vide pour sélectionner les contours entièrement inclus. Maj+clic ajoute ou retire de la sélection ; Maj+glisser ajoute. Ctrl+clic prend en compte l’intérieur des formes ; Ctrl+glisser inclut les contours traversés. Ctrl/⌘+A sélectionne tout.

## Sélectionner des segments

Sélection de segments sélectionne des parties de contours plutôt que des objets entiers. Appuyez sur **2**, appuyez sur **V** ou **Maj+V** lorsque Sélection est actif, ou maintenez le bouton Sélection enfoncé et choisissez **Sélection de segments** ; appuyez sur **1** pour revenir à la sélection d’objets. Un segment est la partie d’un contour comprise entre des croisements avec d’autres contours visibles, des coins vifs, des extrémités ouvertes et des points d’ancrage de courbe, c’est-à-dire les mêmes portions que celles retirées par [Ajuster](#transforms/trim). Le segment sous le pointeur est mis en évidence au survol.

Cliquez sur un segment pour le sélectionner ; Maj+clic ajoute ou retire des segments. Faites glisser sur une zone vide pour sélectionner les segments entièrement inclus ; Ctrl+glisser sélectionne aussi les segments qui traversent le rectangle, et Maj+glisser ajoute à la sélection. Ctrl/⌘+A sélectionne tous les segments des objets visibles et déverrouillés. Les objets masqués et verrouillés sont ignorés. Échap vide la sélection ; appuyez à nouveau pour revenir à la sélection d’objets.

Comme pour les objets, un glissement ne déplace pas les segments. Appuyez sur **G** pour déplacer, **E** pour faire pivoter, **S** pour redimensionner ou **M** pour appliquer une symétrie aux segments sélectionnés, avec le panneau de transformation, la poignée et le pivot habituels. La transformation détache les segments de leurs formes : chaque forme est scindée aux extrémités des segments, et les segments deviennent des objets distincts dans le même groupe. Coins n’est pas disponible pour les segments. Alt+clic sur un contour insère un point d’ancrage, qui scinde le segment à cet endroit. Suppr ou Retour arrière retire les segments sélectionnés de leurs formes. **Séparer** (Ctrl/⌘+Maj+D) en fait des objets distincts sans les déplacer. **Dupliquer** (Ctrl/⌘+D) ajoute des copies décalées et Ctrl/⌘+C les copie pour les coller ; les formes d’origine restent entières. Chaque opération constitue une étape d’annulation et laisse Sélection de segments actif avec les segments obtenus sélectionnés. Pendant la transformation de segments, les autres outils restent indisponibles jusqu’à ce que vous appliquiez ou annuliez ; passer de Déplacer à Faire pivoter, Redimensionner ou Symétrie repart des segments d’origine, et Échap y revient.

Maintenez Ctrl pour afficher la longueur des segments. Lorsqu’un segment couvre un bord droit entier, cliquez sur sa longueur pour modifier ce bord comme lors de la sélection d’objets.

![Segments sélectionnés avec leurs longueurs et les actions sur les segments](/manual/images/segment-selection.png)

## Modifier les points d’ancrage et les courbes

Alt+clic sur un bord qui n’est pas du texte insère un point d’ancrage lorsque c’est possible. Sélectionnez un seul tracé pour faire glisser ses points d’ancrage. Vous pouvez garder Alt enfoncé en cliquant ou en faisant glisser les points d’ancrage et les poignées de courbe visibles. Sur les courbes à points de contrôle, faites glisser les poignées pour façonner la courbe ; un double-clic sur un point d’ancrage le fait basculer entre vif et lisse. Les boutons Vif et Lisse sont aussi disponibles dans Coordonnées des sommets.

Maintenez Maj pendant le glissement d’un point d’ancrage pour contraindre son déplacement par pas de 45° depuis sa position d’origine, selon les axes du canevas, même pour les objets pivotés. Appuyez sur Maj ou relâchez-la pendant le glissement pour changer immédiatement la contrainte. L’accrochage à la grille ou aux objets ne s’applique que s’il conserve cette direction ; Alt l’ignore tout en gardant la contrainte d’angle. Les poignées de contrôle des courbes gardent leur comportement habituel. La barre d’état en bas à gauche affiche le déplacement X/Y signé par rapport à la position d’origine du point d’ancrage dans les unités choisies, accrochage et contraintes compris. Échap annule la modification.

![Déplacement d’un point d’ancrage contraint avec Maj](/manual/images/vertex-snap.png)

Suppr ou Retour arrière supprime la sélection lorsque le canevas ou une ligne d’objet a le focus. Maj+clic sur des lignes d’objets sélectionne une plage continue, Ctrl/⌘+clic sélectionne ou désélectionne des lignes une à une pour la suppression. Pendant que vous renommez un objet, ces touches modifient son nom. Ctrl/⌘+D duplique la sélection. Consultez [transformations](#transforms) pour déplacer, faire pivoter ou redimensionner.

Les tracés de couture convertis peuvent être sélectionnés en mode Sélection pour modifier leur géométrie. Alt+clic insère un point d’ancrage ; faites glisser les points d’ancrage ou les poignées de courbe pour remodeler la ligne. La couture suit ces modifications et reste continue au niveau des points d’ancrage insérés. Ouvrez **Ligne de couture** pour modifier les paramètres de couture.

Double-cliquez sur un point d’ancrage de polyligne pour le rendre lisse avec des poignées ; double-cliquez à nouveau pour le rendre vif. Maintenez Alt en faisant glisser une poignée de courbe pour la déplacer indépendamment. Un glissement sans Alt rend de nouveau les deux poignées symétriques.

Les rectangles sélectionnés présentent quatre points d’ancrage de coin. En faire glisser un librement convertit le rectangle en polygone fermé ; un double-clic rend ce coin lisse. Les autres coins arrondis gardent leur arrondi. Un simple clic laisse le rectangle inchangé.

## Dupliquer, copier et coller

Ctrl/⌘+D duplique la sélection. Ctrl/⌘+C copie les objets sélectionnés dans le presse-papiers du système ; Ctrl/⌘+V les colle, coutures comprises. Dans le Modèle, les deux commandes fonctionnent aussi après que le pointeur a quitté le canevas, en utilisant sa dernière position sur le canevas. Placez le pointeur à l’endroit voulu du canevas avant de coller pour y placer les copies. Dans les onglets d’impression, gardez le pointeur sur le canevas pour les deux commandes. Chaque objet conserve le décalage qu’il avait avec le curseur au moment de la copie. Le collage fonctionne entre onglets et entre sessions et crée une seule étape d’annulation. Terminez les modifications en cours avant de copier ou de coller. Pendant la saisie dans un champ, copier et coller agissent sur son texte.

## Copier l’apparence

Un clic droit sur un objet dans le panneau Objets du modèle propose **Dupliquer**, **Copier le style**, **Coller le style** et **Renommer**. Un clic droit sur une ligne sélectionnée conserve la sélection multiple ; sinon, il sélectionne cette ligne. Dupliquer et Coller le style s’appliquent à la sélection, tandis que Copier le style et Renommer utilisent l’objet cliqué.

Copier le style copie dans le presse-papiers du système la couleur de remplissage, son opacité et le type de remplissage, ainsi que la couleur, l’opacité et le style du contour. Ctrl/⌘+V sur le canevas ou sur une ligne d’objet, ou Coller le style dans le menu, l’applique en une seule étape d’annulation aux objets sélectionnés qui ont une surface remplissable. Les tracés ouverts et le texte sont ignorés. Le style par défaut copie la couleur du thème actuel et une opacité de 5 %, sans la mise en évidence de la sélection. Coller le style n’apparaît qu’après que Copier le style a mémorisé un style dans cet éditeur. Le collage depuis le menu utilise cette copie mémorisée sans autorisation de lecture du presse-papiers. Si l’écriture dans le presse-papiers du système est bloquée, la copie et Ctrl/⌘+V fonctionnent quand même dans cet éditeur. Copier à nouveau des objets rétablit le collage normal d’objets.

![Menu contextuel d’un objet](/manual/images/object-context-menu.png)

## Masquer et verrouiller des objets

Utilisez les boutons œil et cadenas à droite de chaque ligne d’objet pour le masquer ou l’afficher, le verrouiller ou le déverrouiller sans le sélectionner au préalable. Un cadenas gris plein indique un objet ou un groupe verrouillé localement ; un cadenas ouvert n’est que dessiné en contour. Modifier un autre objet conserve votre sélection. Ces boutons sont désactivés pendant les dessins inachevés, les modifications de propriétés et les aperçus des outils de modification ; appliquez ou annulez la modification pour les réactiver. Les objets masqués restent dans le panneau mais disparaissent du canevas, de l’accrochage et de l’ajustement de la vue. Pour en retrouver un, survolez sa ligne, ou celle d’un groupe qui le contient ; un contour en pointillés indique où il se trouve sur le canevas. Masquer conserve la sélection. Lorsque la ligne cliquée fait partie d’une sélection de plusieurs objets ou groupes, son nouvel état s’applique à tous les éléments sélectionnés : un seul clic les masque, les affiche, les verrouille ou les déverrouille tous. Alt+clic sur un œil n’affiche que la sélection (ou seulement la ligne cliquée si elle n’est pas sélectionnée) et masque tout le reste, en affichant si nécessaire les groupes parents masqués. Un nouvel Alt+clic sur cet œil, tant que tout le reste est encore masqué, réaffiche tous les objets. Lorsqu’un objet sélectionné est verrouillé, tous les outils de modification (Déplacer, Faire pivoter, Redimensionner, Symétrie, Coins, Joindre, Ajuster et Ligne de couture) sont désactivés. Les objets verrouillés peuvent être sélectionnés, copiés et dupliqués, mais ne peuvent être ni modifiés ni supprimés avant d’être déverrouillés. Les duplicata sont d’abord déverrouillés. La visibilité peut être modifiée même en état verrouillé. Les deux états sont enregistrés avec le projet, et leur basculement peut être annulé et rétabli.

![Commandes de visibilité et de verrouillage des objets](/manual/images/object-states.png)

## Groupes d’objets

Le panneau Objets du modèle affiche en premier l’objet situé au premier plan. Le bouton dossier-plus (**Nouveau groupe**) crée un groupe contenant tous les objets et groupes sélectionnés. Si rien n’est sélectionné, il crée un groupe vide. **Grouper la sélection** dans le menu contextuel ou Ctrl/⌘+G groupe aussi la sélection. Les groupes peuvent contenir des objets et d’autres groupes. Cliquez sur le nom d’un groupe pour sélectionner son contenu ; Ctrl/⌘+clic sélectionne ou désélectionne le groupe ; Maj+clic sélectionne une plage de lignes visibles. Les clics sur le canevas sélectionnent toujours des objets individuels.

Les nouveaux groupes s’ouvrent avec le nom par défaut sélectionné, de sorte que la saisie le remplace immédiatement. Appuyez sur Entrée pour confirmer. Utilisez la flèche pour replier ou déplier un groupe. Replier un groupe masque seulement ses lignes dans le panneau. Un double-clic ou F2 renomme un groupe, avec son nom actuel sélectionné pour être remplacé. **Dégrouper** laisse son contenu en place. Suppr sur un groupe sélectionné supprime aussi son contenu ; un contenu verrouillé empêche la suppression.

L’œil et le cadenas d’un groupe s’appliquent à tous ses descendants. Afficher ou déverrouiller un groupe conserve l’état propre de chaque enfant. Les icônes d’œil et de cadenas des enfants affichent toujours leur propre état local. Les commandes des enfants modifient leur état local même lorsqu’un ancêtre les masque ou les verrouille. Un état hérité reste effectif jusqu’à ce que l’ancêtre soit affiché ou déverrouillé. Les éléments verrouillés peuvent quand même être réorganisés dans le panneau.

## Réorganiser et imbriquer des objets

Faites glisser une ligne d’objet ou de groupe pour la réorganiser. Un contour vide en pointillés réserve l’emplacement de destination pendant que les autres lignes s’écartent. Un aperçu flottant suit le pointeur et indique un nombre lorsque plusieurs éléments sont déplacés. Pour les dossiers, le milieu de la ligne vise l’insertion à l’intérieur, même s’il est replié ; le contour est en retrait pour montrer le niveau de destination. Les groupes dépliés exposent leurs lignes enfants pour l’insertion ; les groupes vides offrent une zone de dépôt sans libellé. Une zone de dépôt sans libellé apparaît sous la liste défilante des objets pendant le glissement ; déposez-y des éléments pour les déplacer au premier niveau, même si tous les objets sont groupés. Vous pouvez aussi faire glisser une ligne imbriquée dans sa marge de retrait gauche pour la déplacer au premier niveau. Faire glisser une ligne sélectionnée déplace ensemble les éléments sélectionnés. Échap annule un glissement. Chaque déplacement terminé constitue une étape d’annulation. Déplacer un groupe déplace tout son contenu ; un groupe ne peut pas se contenir lui-même.

![Contour de destination lors de la réorganisation des objets](/manual/images/reorder-objects.png)

Pour organiser au clavier, donnez le focus à une ligne et utilisez Alt+Maj+Flèche haut/bas pour la réorganiser, Alt+Maj+Flèche droite pour la déplacer dans le groupe précédent, ou Alt+Maj+Flèche gauche pour la sortir au niveau parent.

![Groupes d’objets imbriqués](/manual/images/object-groups.png)

Survolez une ligne d’objet ou de dossier pour voir un aperçu de taille moyenne de son dessin source actuel. L’aperçu est en lecture seule et se ferme lorsque vous quittez la ligne ou commencez à la faire glisser.

## Modifier des résultats composés

Joindre et les outils booléens peuvent produire un seul objet composé contenant un contour extérieur, des trous ou des contours séparés. Faites glisser ses points d’ancrage et ses poignées normalement ; un double-clic sur un point d’ancrage le fait basculer entre vif et lisse. Les champs numériques des sommets dans l’inspecteur restent disponibles pour les types de tracé d’origine.

Alt+clic sur un contour insère un point d’ancrage. Les coutures existantes restent attachées au bord scindé et aux contours non modifiés, ce qui préserve la couture de chaque contour fermé. Annuler rétablit ensemble la géométrie et les coutures.

Maintenez Ctrl pour afficher une cote pour chaque bord cubique ; les bords courbes affichent la longueur de leur arc. Décalage (O) accepte aussi les objets composés. Annuler abandonne l’aperçu du décalage sans modifier la source.

![Contour composé avec un bord courbe, un trou et des cotes de bords logiques](/manual/images/compound-editing.png)
