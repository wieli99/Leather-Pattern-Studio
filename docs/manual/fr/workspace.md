# Espace de travail

Utilisez **Modèle** pour dessiner et modifier votre patron. Des onglets d’impression facultatifs disposent des copies sur du papier réel ; sélectionnez l’onglet **A4** ou [créez une mise en page d’impression](#printing) lorsque vous êtes prêt à exporter.

![Espace de dessin avec les outils, les objets, les propriétés et l’aide de l’outil](/manual/images/workspace.png)

## Trouver les outils et leurs variantes

La barre d’outils de gauche sélectionne les outils de dessin. Faites un clic droit sur un outil groupé ou maintenez-le enfoncé pour ouvrir ses variantes. Vous pouvez aussi donner le focus à son bouton et appuyer sur Flèche bas. Le bouton mémorise la dernière variante. Appuyez de nouveau sur sa lettre de raccourci pour passer à la variante suivante ; Maj+lettre revient à la précédente.

Sélectionnez un objet pour afficher ses Propriétés. La barre d’édition sous le canevas reste visible pendant le dessin et est masquée pendant la couture. Sélectionnez les objets concernés avant d’ouvrir une opération d’édition. Son bouton Sélectionner des objets indique le nombre de cibles ; cliquez dessus pour sélectionner à nouveau, puis sur **Confirmer la sélection** pour terminer avant de continuer. L’Aide de l’outil, dans le panneau de droite, décrit l’opération en cours. Si un raccourci ne fait rien, cliquez d’abord sur le canevas et terminez ou annulez toute modification en cours.

Changer de fenêtre conserve les dessins inachevés, les opérations de couture et les aperçus de transformation. Les glissements de souris en cours s’arrêtent lorsque la fenêtre perd le focus ; revenez-y pour continuer ou confirmer l’outil en attente. Les touches de modification maintenues sont réinitialisées.

## Utiliser Propriétés et l’Aide de l’outil

Propriétés regroupe les réglages sous Objet, Géométrie et Apparence. Sélectionnez un objet pour voir ses champs disponibles ; dépliez Coordonnées des sommets pour les points individuels. Entrée ou la sortie d’un champ de propriété applique la valeur. Échap rétablit la valeur de départ. Chaque modification de propriété appliquée peut être annulée.

Cliquez sur les en-têtes de section pour les replier ou les déplier ; Entrée et Espace fonctionnent lorsqu’un en-tête a le focus. Les sections mémorisent leur état. La liste des objets reste dépliée. Consultez [sélection et groupes](#selection) pour organiser les objets.

## Régler les unités, la grille et le thème

Ouvrez **Paramètres** pour choisir les millimètres, les pouces en fractions ou les pouces décimaux, ainsi que le pas de la grille, le style de grille, le thème, la langue et les Règles des axes. Changer d’unité conserve les dimensions physiques. Les préférences d’unité s’appliquent à tous les projets et sont mémorisées dans ce navigateur. **Langue** suit par défaut la langue du système ; une langue choisie reste mémorisée dans ce navigateur. Les nombres utilisent toujours un point décimal, quelle que soit la langue.

Les Paramètres se ferment lorsque vous cliquez ailleurs ou appuyez sur Échap. Utilisez le bouton d’épingle en haut du panneau pour le garder ouvert pendant que vous travaillez ; cliquez à nouveau sur **Paramètres** pour le fermer. L’épingle est mémorisée dans ce navigateur. [Variables](#measurements/reuse-values-with-variables), à côté de Paramètres, fonctionne de la même façon. Les [extensions](#plugins) se gèrent aussi dans Paramètres.

Saisissez un pas de grille personnalisé ou choisissez une valeur prédéfinie avec sa flèche de liste déroulante. Une valeur prédéfinie s’applique immédiatement. L’affichage de la grille et l’accrochage sont indépendants : utilisez les commandes Accrochage à la grille et Accrochage aux objets du pied de page pour décider à quoi le pointeur s’accroche.

![Choix des unités et réglage du pas de la grille](/manual/images/inch-settings.png)

## Gagner de la place

Utilisez les onglets latéraux pour masquer ou afficher les outils, l’inspecteur et la barre d’état. Leur visibilité est commune au Modèle et aux onglets d’impression, et mémorisée dans ce navigateur.

![Mise en page d’impression avec les commandes pour masquer ou afficher les panneaux](/manual/images/print-panel-toggles.png)

## Naviguer sur le canevas

Espace+glisser ou glisser avec le bouton du milieu fait défiler la vue en conservant les objets sélectionnés et leurs outils de sélection. La molette fait défiler la vue ; Ctrl/⌘+molette zoome autour du pointeur. Lorsque le canevas a le focus, **Ctrl/⌘+Maj+F** ajuste la vue à tous les objets et **Maj+F** à la sélection dans le Modèle. Le bouton Ajuster à la vue sous Rétablir ajuste aussi la vue. Dans un onglet d’impression, Ctrl/⌘+Maj+F ajuste la vue aux pages.

Le pied de page indique la version de l’application. Mentionnez-la lorsque vous [signalez un problème](#troubleshooting/report-a-bug). Enregistrez avant d’accepter une mise à jour de l’application ; consultez [utilisation hors ligne](#files).

## Téléphones et tablettes

L’éditeur fonctionne aussi dans le navigateur web d’un téléphone. Sur un écran étroit, les outils passent dans une barre défilante sous le canevas, et l’en-tête garde **Enregistrer**, les autres actions de projet se trouvant dans le menu **⋯**. Le bouton de panneau en haut à droite du canevas ouvre Objets du modèle, Propriétés et Aide de l’outil dans un volet sous le canevas ; touchez-le à nouveau pour fermer le volet. Les réglages d’un outil s’ouvrent en pleine largeur au-dessus des outils et ferment le volet pour garder le canevas visible ; vous pouvez rouvrir le volet à tout moment tant que l’outil reste ouvert. Touchez la flèche en haut à droite des réglages de l’outil pour les réduire à leur titre, **Appliquer** et **Annuler**, par exemple pour toucher des bords pendant la couture ; ce choix s’applique à tous les outils jusqu’à ce que vous les dépliiez. En mode paysage, les outils restent sur le bord gauche.

![Disposition sur téléphone avec le volet des objets ouvert](/manual/images/phone-layout.png)

Sur les écrans tactiles :

| Geste | Action |
| --- | --- |
| Toucher | Sélectionner, placer un point ou appuyer sur un bouton |
| Glisser avec un doigt | Dessiner, déplacer ou sélectionner par rectangle, comme un glissement de souris |
| Glisser ou pincer avec deux doigts | Faire défiler et zoomer le canevas ou la feuille d’impression |
| Toucher deux fois | Modifier un texte, basculer un sommet entre vif et lisse, ou fermer un tracé |
| Maintenir un outil | Ouvrir ses variantes |
| Maintenir une ligne, puis glisser | Réorganiser des objets, des onglets d’impression ou des favoris ; un balayage rapide fait défiler à la place |

Pendant le tracé d’un chemin ou d’une courbe, **Supprimer le dernier point**, **Fermer** et **Terminer** apparaissent au-dessus des outils ; ils remplacent Retour arrière, Entrée et le clic droit. Les doigts disposent de zones de contact plus grandes que la souris : les petits détails sont donc plus faciles à modifier après un zoom avant. Les raccourcis clavier et les fonctions qui nécessitent Maj, Alt ou Ctrl, comme ajouter à une sélection avec Maj, contraindre les angles, désactiver temporairement l’accrochage et insérer des points d’ancrage avec Alt, ne sont pas disponibles sans clavier ; désactivez plutôt l’accrochage avec **Accrochage à la grille** et **Accrochage aux objets**. Faire glisser des objets du modèle depuis la liste des sources d’impression vers une feuille nécessite une souris.

## Recherche et favoris

Appuyez sur **F** ou cliquez sur Rechercher dans la barre d’outils du bas pour trouver des outils d’édition par leur nom ou des mots associés. Sélectionnez un résultat pour l’ouvrir. Les outils qui nécessitent une sélection restent indisponibles jusqu’à ce que des objets compatibles soient sélectionnés.

Utilisez le menu **…** d’un résultat ou faites un clic droit dessus pour ouvrir sa documentation ou l’ajouter aux favoris. Jusqu’à dix favoris sont mémorisés d’un projet à l’autre. Faites glisser les favoris pour les réorganiser ; faites un clic droit sur l’un d’eux pour le retirer.

![Recherche d’outils et menu des favoris](/manual/images/tool-search.png)

## Nouveautés

Cliquez sur le numéro de version dans la barre d’état pour voir ce qui a changé dans cette version : sa date de publication, toute modification du format de fichier des projets enregistrés et les changements les plus importants. **Journal complet sur GitHub** ouvre l’historique complet des versions ; une connexion Internet est nécessaire. Sur les téléphones et les fenêtres étroites, choisissez **Nouveautés** dans le menu **Plus d’actions** de l’en-tête.

Après une mise à jour, **Nouveautés** s’ouvre une fois de lui-même au premier démarrage de la nouvelle version. Il ne s’ouvre pas lors de votre toute première visite, ni dans un navigateur qui bloque le stockage du site.

## Commentaires et signalement de bugs

Dans la barre d’état de l’un ou l’autre espace de travail, l’icône de discussion à droite du numéro de version ouvre **Commentaires** pour les idées et les discussions, et l’icône d’insecte ouvre **Signaler un bug** pour les problèmes ; consultez [signaler un bug](#troubleshooting/report-a-bug). Sur les téléphones et les fenêtres étroites, les deux se trouvent plutôt dans le menu **Plus d’actions** de l’en-tête. Les deux nécessitent une connexion Internet.
