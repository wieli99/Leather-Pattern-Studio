# Lignes de couture

## Barre d’outils et options

Choisissez **Ligne de couture** (le bord arrondi avec des marques de point en retrait qui suivent la couture) au-dessus de Texte dans la barre d’outils principale, ou appuyez sur **I** lorsque le canevas a le focus. La rangée du bas au centre contient alors les outils de couture à la place de Déplacer, Faire pivoter et des autres outils de transformation. Survolez un outil pour voir son nom et ses instructions. Les outils indisponibles restent à leur place et expliquent quelle sélection ils nécessitent.

Sélectionnez un outil pour afficher ses réglages dans le petit cadre d’options à côté de la barre latérale. **Appliquer** et **Annuler** restent dans ce cadre. Appliquer, Entrée ou un clic droit valide l’opération active en une seule étape d’annulation. Annuler abandonne son aperçu. Les deux reviennent à la sélection dans le mode couture ; cliquez sur une ligne ou choisissez **Placer ou modifier une couture** pour rouvrir les paramètres de la ligne.

**Changer d’outil abandonne les modifications non appliquées**, comme avec Déplacer et Faire pivoter. Appliquez avant de changer d’outil si vous voulez conserver l’aperçu. Cliquer sur l’outil déjà actif le conserve. Échap quitte d’abord l’édition de trous individuels, puis annule l’opération, puis revient à Sélection lorsque rien n’est en cours. Des réglages non valides laissent l’aperçu disponible pour correction.

![Barre d’outils de couture avec les options contextuelles de Lier et Appliquer/Annuler](/manual/images/stitch-toolbar.png)

| Outil | Fonction et options |
| --- | --- |
| Placer ou modifier une couture | Placer des lignes et modifier le type, la taille, l’espacement, le retrait, l’alignement, les marges et le nombre |
| Prolonger la rangée | Prolonger la section sélectionnée ; régler l’écart, le nombre, l’espacement et la marge de fin |
| Reporter la couture | Placer la couture sélectionnée sur des pièces réceptrices avec une source flottante |
| Lier / Délier | Prévisualiser l’ajout ou le retrait de relations de contrôle du nombre de trous |
| Fusionner | Prévisualiser la jonction de lignes reliées dans l’ordre de sélection avec les réglages de la première ligne |
| Scinder | Prévisualiser la séparation de tous les bords ou la scission à une jonction choisie |
| Convertir en ligne de couture | Prévisualiser la conversion du tracé sélectionné sans couture |

La gestion des préréglages reste à côté de ceux-ci. Détacher et Supprimer le report restent à côté de leurs enregistrements de report individuels.

## Placer et sélectionner des coutures

1. Activez Ligne de couture et choisissez les réglages de ligne voulus.
2. Survolez un bord pour prévisualiser la couture. Sur les tracés ouverts, pointez le côté souhaité. Les pièces fermées sont cousues à l’intérieur. Chaque bord, segment de courbe et coin arrondi est une cible distincte ; les cercles et les ellipses utilisent tout leur périmètre.
3. Cliquez pour placer un aperçu. Ajoutez avec Maj un côté adjacent d’un rectangle arrondi pour inclure le coin intermédiaire non cousu. Maj pendant le placement fusionne les coutures voisines compatibles ; des réglages voisins différents sont refusés.
4. Appliquez pour conserver le résultat, ou Annulez pour l’abandonner.

Cliquez sur le tracé de couture visible pour le sélectionner ; il n’est pas nécessaire de cliquer sur le bord source. En mode Sélection, cliquer sur une couture attachée ordinaire ouvre les paramètres de couture. Maj+clic ajoute ou retire des lignes. Alt+clic sélectionne toutes les coutures visibles et déverrouillées d’une pièce ; Alt+Maj+clic les ajoute.

![Paramètres de la ligne de couture et rectangle arrondi cousu](/manual/images/stitch-lines.png)

## Réglages et alignement

L’espacement est de **3.85 mm** par défaut, avec les suggestions **3.00, 3.38, 3.85, 4.00, 5.00**. Le retrait est de **3.00 mm** par défaut, avec les suggestions **2.50, 2.00, 3.00, 4.00, 5.00**. Saisissez des valeurs personnalisées ou utilisez les suggestions de la liste déroulante. L’espacement doit être d’au moins 0.01 mm ; le retrait et les marges peuvent être nuls.

Français est une fente étroite inclinée ; Japonais est un losange incliné ; Rond est circulaire ; Plat est une fente alignée sur le tracé. Le diamètre de Rond est de 0.8 mm par défaut et la longueur de Plat de 1.4 mm. Leurs champs de dimension acceptent 0.1–5 mm. L’épaisseur de Plat varie proportionnellement. Les tailles ne modifient pas la position des trous ; de grands trous peuvent se chevaucher. **Griffe inversée** inverse l’inclinaison sans déplacer les trous ni inverser leur numérotation ; les trous ronds ne changent pas d’aspect.

Centre répartit la longueur restante entre les deux extrémités ; Début la laisse à la fin ; Fin la laisse au début. La flèche indique le sens du tracé. L’espacement suit le tracé en retrait en millimètres physiques. Les marges de début et de fin raccourcissent l’intervalle utilisable avant l’application de l’alignement.

Les boucles fermées conservent l’espacement et laissent un écart résiduel. Leur repère circulaire indique le raccord de référence : Début place l’écart avant celui-ci, Fin après, et Centre de part et d’autre. Le trou du raccord n’est pas dupliqué.

Les réglages et les étiquettes des préréglages suivent Paramètres → Unités. Le mode pouces accepte les fractions et les décimales tout en conservant les dimensions physiques. Consultez [Cotes et accrochage](#measurements).

## Trous individuels et préréglages

Ctrl+clic sur un trou n’affiche que son type, le diamètre ou la longueur applicable, et **Revenir aux paramètres de la ligne**. Ctrl+Maj+clic ajoute ou retire des trous, y compris sur différentes lignes modifiables. Les sélections mixtes affichent des valeurs mixtes. Les modifications s’affichent immédiatement en aperçu ; Appliquer les valide. Choisissez **Paramètres de la ligne** ou cliquez normalement sur une ligne pour revenir aux réglages de la rangée.

L’espacement, le retrait, l’alignement, le nombre et la griffe inversée appartiennent à la ligne. Les remplacements d’apparence suivent les numéros de trou lorsque l’espacement change ; les remplacements temporairement hors limites restent enregistrés. Fusionner et Scinder conservent les remplacements compatibles et expliquent les conflits. Les trous reportés liés suivent leur source ; détachez-les avant de les modifier indépendamment.

Le sélecteur **Charger un préréglage** dans **Préréglages** applique un préréglage du navigateur à l’aperçu. Appliquer valide les paramètres de la ligne. La section **Préréglages** propose aussi Enregistrer sous, Mettre à jour, Renommer et Supprimer. Les préréglages sont enregistrés immédiatement dans ce navigateur, indépendamment de l’historique d’annulation du document. Exporter les préréglages télécharge une sauvegarde ; Importer des préréglages la vérifie et propose Fusionner ou Remplacer. Les préréglages des anciens projets restent lisibles et peuvent être importés explicitement.

## Rangées comptées et écarts volontaires

Choisissez **Nombre de trous → Nombre fixe** et saisissez le nombre de trous. Deux trous à 3.38 mm couvrent exactement 3.38 mm au lieu de s’étirer pour remplir le bord. L’alignement positionne la rangée dans la longueur disponible. Les nombres qui ne tiennent pas sont refusés.

Prolonger la rangée nécessite une section précédente à nombre fixe ; le prolongement peut utiliser un nombre Auto. Appliquez la première rangée, puis sélectionnez-la et faites un Maj+clic sur une position libre plus loin sur le même bord. Saisissez un nombre et l’**Écart jusqu’au trou suivant**, mesuré depuis le dernier trou de la rangée précédente. Par exemple, placez deux trous à 3.38 mm et prolongez avec un écart plus grand pour éviter le bord d’une poche. Les modifications de nombre ou d’espacement en amont déplacent le prolongement ; supprimer la rangée précédente conserve la position de la rangée suivante en tant que rangée indépendante.

Cliquer sur une position libre d’un bord partiellement cousu démarre une section indépendante. Sa rangée initiale d’un trou peut être allongée en saisissant un nombre. Les sections peuvent utiliser un nombre Auto ou fixe ; les étendues qui se chevauchent et les positions en double sont refusées. Fusionner et Scinder agissent sur des lignes sur toute la longueur, pas sur des rangées comptées.

## Fusionner, scinder et lier

Sélectionnez deux lignes reliées ou plus sur la même pièce, puis choisissez **Fusionner**. Chaque ligne sélectionnée suivante doit prolonger la chaîne reliée ; une étape intermédiaire non reliée est refusée. Vérifiez l’aperçu de l’espacement continu et appliquez. La première ligne sélectionnée fournit les réglages. Les tracés ouverts exigent des côtés correspondants. Les coins vifs utilisent des jonctions en onglet ; les jonctions non valides sont refusées.

Sélectionnez une ligne couvrant plusieurs bords et choisissez **Scinder**. Choisissez **Tous les bords** ou **À une jonction** et sélectionnez un point de scission. Une jonction ouvre une boucle fermée à cet endroit ou divise une chaîne ouverte. Changer de méthode reconstruit l’aperçu à partir de la ligne d’origine. Les résultats conservent leurs réglages et s’alignent indépendamment.

Choisissez **Lier** (l’icône de chaîne reliée) pour des lignes indépendantes ayant le même nombre de trous. L’aperçu ne déplace pas les trous et n’ajuste pas l’espacement. Les liens sélectionnés existants sont combinés. **Délier** utilise l’icône de chaîne correspondante avec une liaison centrale rompue et prévisualise le retrait des membres sélectionnés ; les relations de moins de deux membres disparaissent.

![Lignes de couture liées avec des indicateurs de chaîne numérotés](/manual/images/stitch-links.png)

Les liens valides affichent une chaîne et un numéro tant que le mode couture est actif ou que Ctrl est maintenu. Les nombres différents affichent des indicateurs rouges de chaîne rompue jusqu’à leur correction. Pour une sélection de deux membres, les informations indiquent la différence de nombre. Scinder et supprimer retirent les appartenances aux liens concernés.

## Géométrie et avertissements

Les coutures suivent les déplacements, rotations, redimensionnements et modifications de bords, tandis que le retrait, l’espacement et les tailles restent physiques. Supprimer un bord supprime sa couture ; les rangées restantes conservent leurs réglages. Une géométrie de retrait non valide affiche un avertissement. Sur les contours composés, la couture doit rester dans la matière sans traverser un trou ni la limite extérieure ; réduisez le retrait si un autre contour la gêne.

Arrondir un coin couvert par un groupe fusionné ajoute le nouvel arc à ce groupe et recalcule l’espacement continu. Si un seul des bords adjacents est cousu, ou si les bords appartiennent à des groupes séparés, l’arc reste sans couture.

![Couture fusionnée s’adaptant aux coins arrondis](/manual/images/rounded-stitching.png)

Sur les polygones à coins vifs, la couture s’arrête aux intersections des bords voisins en retrait, ce qui maintient les trous en retrait des côtés adjacents même lorsque ces côtés ne sont pas cousus. Les marges sont mesurées à partir de ces intersections.

![Lignes de couture en retrait des trois côtés d’un triangle](/manual/images/triangle-stitching.png)

## Convertir et modifier un tracé

Sélectionnez un tracé sans couture et activez Ligne de couture. Choisissez **Convertir en ligne de couture** (la courbe en S faite de petites marques de point) dans la barre d’outils du bas. L’aperçu montre une couture continue sur tout le tracé avec un retrait nul ; Appliquer la conserve et Annuler rétablit le contour. Supprimer son dernier groupe de couture supprime le tracé converti.

Passez à **Sélection (V)** pour modifier la géométrie du tracé de couture. Alt+clic insère des points d’ancrage ; faites glisser les points d’ancrage ou les poignées de courbe pour le remodeler. La couture reste continue au niveau des points d’ancrage insérés. Ce changement d’outil n’applique pas un aperçu de couture non confirmé.

![Un tracé converti dans l’outil Ligne de couture](/manual/images/converted-stitching.png)

## Reporter la couture

Contrairement aux liens ordinaires de contrôle du nombre de trous, Reporter la couture conserve la position réelle des trous de la source au lieu de centrer chaque ligne réceptrice indépendamment.

1. Sélectionnez les lignes à reporter sur une ou plusieurs pièces sources. Leurs positions et angles relatifs actuels sont conservés pendant le placement.
2. Choisissez **Reporter la couture** (deux coins cousus reliés par une flèche) dans la barre d’outils du bas. L’aperçu flottant montre le contour de la source et uniquement les lignes sélectionnées.
3. Déplacez-le au-dessus des pièces réceptrices avec l’accrochage habituel à la grille et aux objets. La molette fait pivoter de 1°, Ctrl/⌘+molette zoome, Maj donne 5°, et Alt permet une rotation libre et ignore l’accrochage du placement. Maintenez Espace pour naviguer dans la vue ; Espace+Ctrl+molette zoome.
4. Vérifiez les résultats sur les pièces réceptrices. Un clic gauche place et fige l’aperçu. Les clics gauches suivants le repositionnent. Appliquer, un clic droit ou Entrée valide alors ensemble toutes les pièces réceptrices admissibles. S’il n’y a aucune pièce réceptrice admissible, l’aperçu reste actif avec une explication. Annuler l’abandonne.

![Aperçu flottant de la source pour reporter la couture sélectionnée](/manual/images/stitch-transfer.png)

![Report simultané de coutures depuis plusieurs pièces sources](/manual/images/stitch-transfer-multiple.png)

Les pièces fermées visibles et déverrouillées qui contiennent le centre des trous sélectionnés peuvent recevoir la couture. Les centres situés à l’extérieur sont exclus ; des anneaux rouges signalent les empreintes de trous qui touchent ou traversent un bord. Le message d’état indique les réussites et les pièces ignorées. Réutiliser l’outil ajoute des placements indépendants, y compris sur la même pièce réceptrice.

Les modifications de la source mettent à jour les reports liés ; les déplacements et rotations dans la mise en page conservent l’alignement d’assemblage. Des badges numérotés avec une chaîne et un signe égal distinguent les reports des liens de contrôle du nombre. Un placement utilise le même numéro sur sa source et sur toutes les lignes réceptrices ; plusieurs placements sur une même source listent leurs numéros. Les numéros sont conservés lors de l’enregistrement et de la suppression d’autres placements. Survolez un badge ou donnez le focus aux commandes de report pour mettre en évidence les coutures associées. Sélectionnez une ligne reportée pour modifier sa source ou gérer ses enregistrements de report individuels. Les anciens reports rompus conservent leurs données et affichent des avertissements.

**Détacher** conserve les trous actuellement inclus et crée des tracés guides natifs indépendants et modifiables ; les rangées découpées séparées conservent leurs écarts. L’espacement, le retrait, l’alignement, le nombre et l’apparence deviennent modifiables. Modifier le tracé change le guide sans changer le contour de la matière. Les objets guides suivent les déplacements et rotations de leur pièce réceptrice dans la mise en page.

Copier une pièce réceptrice dans la session actuelle de l’éditeur conserve son lien vers la source. Coller dans un autre projet ou un autre éditeur crée une couture indépendante et modifiable. Copier ensemble la source et la pièce réceptrice conserve les liens entre leurs copies. Supprimer une source supprime ses reports liés.


## Supprimer une couture

Lorsque le canevas a le focus, appuyez sur Suppr pour supprimer immédiatement les lignes sélectionnées en une seule étape d’annulation. Annuler les rétablit. Utilisez Sélection (V) pour modifier les tracés de couture convertis ; supprimer leur dernier groupe de couture supprime aussi le tracé converti.

## Sauvegardes des préréglages

Ouvrez **Préréglages** à côté des paramètres de la ligne pour charger ou gérer votre bibliothèque. Fermez-le avec le même bouton ou avec Échap. Les préréglages appartiennent à ce navigateur : exportez donc une sauvegarde avant de passer à un autre navigateur ou appareil. L’importation affiche un aperçu de la bibliothèque entrante : choisissez **Fusionner** pour la combiner aux préréglages existants ou **Remplacer tous les préréglages** pour remplacer la bibliothèque. Les préréglages des anciens projets peuvent être importés par la même vérification.

![Panneau des préréglages à côté des paramètres de couture](/manual/images/stitch-presets.png)
