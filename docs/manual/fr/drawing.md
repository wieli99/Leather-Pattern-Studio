# Outils de dessin

Choisissez un outil, placez ses points de définition, puis saisissez les dimensions avec **Tab** lorsque vous avez besoin d’une taille exacte. Les formes à deux points acceptent aussi le cliquer-glisser. Appuyez sur **Échap** pour annuler une construction inachevée.

## Choisir une variante d’outil

Faites un clic droit sur un bouton groupé de la barre d’outils ou maintenez-le enfoncé pour choisir une variante. Appuyez de nouveau sur P/R/C/H pour passer à la variante suivante ; Maj+lettre revient à la précédente.

Après avoir placé une forme, l’outil de dessin reste actif pour que vous puissiez en placer une autre. Lorsqu’aucun dessin n’est en cours, la barre de sélection du bas et ses raccourcis (comme G pour Déplacer et I pour Ligne de couture) sont disponibles pour la sélection. Les modificateurs de sélection passent en mode Sélection ; Appliquer ou Annuler laisse Sélection actif. Ligne de couture ouvre son propre mode de barre d’outils, et Appliquer le laisse actif. Les raccourcis nécessitent le focus sur le canevas et ne sont pas disponibles pendant la construction d’une forme ou la saisie dans un champ. Échap revient aussi au mode Sélection.

## Tracés (P)
Les variantes sont Polyligne, Courbe et Courbe à points de contrôle. Une polyligne relie des segments droits ; une courbe passe par les points cliqués ; une courbe à points de contrôle utilise des points d’ancrage et des poignées. Un clic crée des points d’ancrage vifs ; un glissement crée des poignées lisses.

Entrée ou un clic droit termine un tracé. Un double-clic ferme les polylignes et les deux variantes de courbe dès que trois points d’ancrage au moins sont placés ; la position du double-clic n’est pas ajoutée. Maj contraint les segments de polyligne à 45°. Retour arrière supprime le dernier point d’ancrage en attente. Échap annule.

## Rectangles (R)
- Rectangle par coins : premier coin, coin opposé ; le glissement fonctionne aussi.
- Rectangle par le centre : centre, puis un coin définissant la demi-largeur et la demi-hauteur.
- Rectangle par trois points : premier coin, largeur et direction, puis hauteur. Une ligne de base suit le pointeur pendant le choix du deuxième point et reste visible pendant le réglage de la hauteur.

![Ligne de base du rectangle par trois points pendant le choix du deuxième point](/manual/images/three-point-rectangle-guide.png)

## Cercles, ellipses et arcs (C)
- Cercle par le centre : centre, point du rayon.
- Cercle par diamètre : les deux extrémités du diamètre.
- Cercle par trois points : trois points non alignés sur la circonférence. Pendant le choix du point 2, un cercle temporaire montre les points 1–2 comme extrémités du diamètre. Pendant le choix du point 3, le cercle d’aperçu passe par les trois points.
- Ellipse par cadre : coins opposés du cadre englobant.
- Ellipse par le centre : centre, premier rayon et direction, puis rayon perpendiculaire.
- Arc par le centre : centre, début, puis extrémité de l’arc. Tournez autour du centre pour régler l’ouverture.
- Arc par trois points : début, fin, puis un point qui donne sa forme à l’arc.

![Cercle de diamètre temporaire pendant le choix du deuxième point](/manual/images/three-point-circle-guide.png)

## Polygones (H)
Polygone par le centre utilise un centre suivi du rayon et de la rotation. Polygone par cadre utilise des coins opposés. Flèche haut/bas ou Maj+molette modifie le nombre de côtés.

Utilisez les [cotes numériques](#measurements) pour des dimensions exactes.

![Menu Polyligne avec les variantes de tracés droits et courbes](/manual/images/tool-variants.png)

## Contraindre les proportions et les directions

Maj contraint les rectangles par coins ou par le centre ainsi que les ellipses et polygones par cadre à une largeur et une hauteur égales. Il accroche à 45° la direction des cercles par le centre ou par diamètre, des polygones par le centre, du premier rayon des ellipses par le centre et de l’extrémité des arcs par trois points. Les courbes accrochent à 45° la direction des points d’ancrage et des poignées de contrôle. Les arcs par le centre accrochent à 45° la direction de départ et l’ouverture. Les cotes saisies sont prioritaires. Maj+molette modifie toujours le nombre de côtés des polygones.

Chaque objet fermé a un léger remplissage intérieur, y compris les polylignes et courbes fermées et les arcs formant un cercle complet. Des objets séparés qui délimitent ensemble une zone ne sont pas remplis comme une seule forme.

Choisissez les menus **Cotes (D)** et **Indicateurs (A)** sous Texte pour les [flèches, réticules et témoins de taille](#indicators).
