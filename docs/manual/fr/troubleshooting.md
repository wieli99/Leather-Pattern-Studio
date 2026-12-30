# Dépannage et limites

## Un raccourci ne fait rien
Cliquez sur le canevas. Les commandes d’une seule lettre sont désactivées dans les champs et les menus. Les transformations exigent une sélection.

## Une forme ne peut pas être créée
Vérifiez l’absence de dimensions nulles, de points de cercle alignés ou de champs numériques non valides. Échap annule la construction sans l’ajouter à l’historique.

## La mauvaise variante s’ouvre
Les outils groupés mémorisent leur dernière variante. Ouvrez le menu pour choisir explicitement, ou parcourez les variantes avec la touche du groupe.

## L’application ne démarre pas
Enregistrez tout travail accessible avant de recharger. Si le démarrage signale une erreur ou dépasse le délai, rechargez et réessayez en ligne. Si l’échec persiste, signalez l’erreur et la version de l’application. Recharger n’efface pas volontairement la récupération, mais gardez des fichiers de projet enregistrés indépendants du stockage du navigateur.

## Un outil ou une propriété est désactivé
Vérifiez si la sélection est verrouillée ou incompatible avec l’outil. Terminez ou annulez les dessins, transformations ou sessions de couture en cours avant de modifier des propriétés. Utilisez le Modèle pour modifier la géométrie source.

## Une extension échoue ou bloque l’éditeur
Appuyez sur Ctrl/⌘+Alt+Maj+P pour recharger sans extensions, puis désactivez ou supprimez l’extension dans **Paramètres → Extensions → Gérer…**. Consultez [Si une extension pose problème](#plugins/if-a-plugin-causes-problems).

## La récupération n’est pas disponible
Enregistrez régulièrement des fichiers de projet. L’accès au stockage du navigateur et sa persistance dépendent des paramètres du navigateur.

## Le chargement hors ligne échoue
Chargez d’abord une version de production en ligne et laissez la mise en cache se terminer. Gardez les fichiers enregistrés indépendants du cache du navigateur.

## Le dossier des projets est indisponible
L’application de bureau ne peut pas atteindre le dossier choisi dans **Paramètres → Dossier des projets**, par exemple parce que son disque est déconnecté ou que le dossier a été déplacé, renommé ou supprimé. Reconnectez le disque, ou cliquez sur le bouton crayon et choisissez à nouveau le dossier. Entre-temps, Ouvrir et Enregistrer continuent de fonctionner avec les boîtes de dialogue de fichiers. Consultez [Utiliser un dossier des projets sur l’ordinateur](#files/use-a-projects-folder-on-the-desktop).

## Un projet manque sur un autre appareil
Les services de synchronisation ne copient les fichiers que lorsqu’ils sont en cours d’exécution, et certains ignorent les types de fichiers inconnus ou les fichiers volumineux. Vérifiez que le service a terminé sur les deux appareils. Pour Obsidian Sync, activez **Sync all other types** sur chaque appareil et vérifiez la limite de taille de fichier de votre forfait. Consultez [Services de synchronisation](#files/sync-services).

## Des copies de conflit apparaissent à côté d’un projet
Les fichiers nommés `Nom (conflit …).leather` sont enregistrés par **Conserver les deux (enregistrer une copie)** lorsqu’un fichier a été modifié sur le disque avant l’enregistrement. Ouvrez les deux versions, conservez celle que vous voulez et supprimez ou renommez l’autre. Attendre que le service de synchronisation ait terminé avant de modifier le projet sur un autre appareil évite les conflits. Consultez [Fichiers modifiés sur un autre appareil](#files/files-changed-on-another-device).

## L’impression n’est pas à la bonne taille
Exportez un PDF depuis une mise en page d’impression, imprimez en Taille réelle / 100 % et désactivez Ajuster à la page. Mesurez un témoin de taille imprimé avant de couper. Le zoom de l’aperçu ne modifie pas les dimensions exportées.

## Limites actuelles
L’éditeur est un espace de travail de patrons en 2D. Dans le Modèle, choisissez **Importer une image**, sélectionnez un SVG, puis choisissez **Convertir en géométrie modifiable** ou **Importer comme image**. La conversion modifiable commence avec **Détecter les lignes de couture** coché. Consultez le sous-ensemble pris en charge et les omissions dans [Fichiers](#files/editable-svg-import). Joindre, Soustraire, Intersection et Exclure prennent en charge les opérations booléennes sur des contours fermés, y compris les courbes et les trous. Joindre des tracés ouverts a ses propres exigences sur les extrémités. Consultez [Joindre](#transforms/join) et [outils booléens](#transforms/subtract-intersect-and-exclude) pour les sélections prises en charge.

## Signaler un bug
Cliquez sur l’icône de bug à droite du numéro de version dans la barre d’état de l’un ou l’autre espace de travail. Sur les téléphones et les fenêtres étroites, choisissez **Signaler un bug** dans le menu **Plus d’actions** de l’en-tête. Le JSON du projet et les informations système sont inclus par défaut ; désactivez l’un ou l’autre pour l’exclure. L’instantané du projet comprend les modifications validées non enregistrées, mais pas les gestes inachevés. Signaler un bug n’enregistre ni ne modifie votre projet.

Cliquez sur **Ouvrir un ticket GitHub**, indiquez les étapes de reproduction, le comportement attendu et réel, la fréquence et d’éventuelles captures d’écran, puis envoyez-le sur GitHub. Un compte GitHub et une connexion internet sont nécessaires. Les rapports envoyés sont publics, y compris le texte du projet ou les images intégrées que vous incluez.

Les grands projets ne tiennent pas dans le lien du ticket. Utilisez **Télécharger le JSON du projet**, puis joignez manuellement le fichier téléchargé au ticket. L’ouverture de GitHub nécessite une connexion internet. Les informations système comprennent le navigateur et la plateforme, la langue, la zone d’affichage, le rapport de pixels et l’état de la connexion ; la version de l’application, l’espace de travail et l’outil actif sont toujours inclus.

![Boîte de dialogue de rapport de bug avec les informations facultatives du projet et du système](/manual/images/bug-report.png)
