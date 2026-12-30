# Extensions

Les extensions ajoutent à l’éditeur vos propres outils, des panneaux latéraux et des formats de fichier, ou modifient son interface. Une extension est un seul fichier JavaScript que vous écrivez vous-même ou que vous obtenez d’une personne de confiance. Sans extension, l’éditeur fonctionne comme décrit dans le reste de ce manuel.

## Installer une extension

1. Ouvrez **Paramètres** et cliquez sur **Gérer…** sous **Extensions**.
2. Cliquez sur **Installer une extension…** et choisissez le fichier `.js` de l’extension.
3. Vérifiez le nom, la version et l’auteur, puis cliquez sur **Installer**. Rien dans le fichier ne s’exécute avant cela.

Les extensions ont un accès complet à l’éditeur et à vos projets, et peuvent envoyer des données sur Internet. N’installez que des extensions que vous avez écrites ou auxquelles vous faites confiance.

![Gestionnaire d’extensions avec trois extensions installées](/manual/images/plugin-manager.png)

Les extensions fonctionnent sur le site web, hors ligne et dans l’application de bureau. Elles restent sur l’appareil et dans le navigateur où vous les avez installées et ne font jamais partie d’un fichier de projet. Effacer les données du site dans le navigateur les supprime aussi. Installer un fichier portant le même identifiant d’extension remplace la version installée.

## Utiliser les outils, panneaux et formats des extensions

Trouvez les outils des extensions avec la [recherche d’outils](#workspace/search-and-favorites) (**F**), où vous pouvez aussi les ajouter à vos favoris. Une extension peut également placer son outil dans la barre d’outils de gauche ou lui attribuer un raccourci.

Un outil avec des réglages ouvre un panneau et affiche un aperçu de son résultat sur le canevas. Modifiez les réglages, puis choisissez **Appliquer**, appuyez sur Entrée ou faites un clic droit pour ajouter le résultat en une seule étape d’annulation. **Annuler** ou Échap abandonne l’aperçu.

![Outil d’extension Card slots avec ses réglages et son aperçu](/manual/images/plugin-tool.png)

Les panneaux des extensions apparaissent dans la barre latérale droite. Les panneaux et les outils avec aperçu sont disponibles dans le Modèle, pas dans les onglets d’impression. Les formats de fichier des extensions se trouvent dans le menu **Extensions** de l’en-tête, qui n’existe que lorsqu’une extension ajoute un format. Sur les téléphones et les fenêtres étroites, ils se trouvent dans le menu **Plus d’actions**.

## Désactiver, mettre à jour ou supprimer une extension

Ouvrez **Paramètres → Extensions → Gérer…** :

- Décochez la case à côté d’une extension pour la désactiver. Ses outils, ses panneaux et ses modifications de l’interface disparaissent aussitôt, et ses valeurs enregistrées sont conservées.
- Cliquez sur **Recharger le fichier** après avoir modifié le fichier de l’extension. Certains navigateurs vous demandent de choisir à nouveau le fichier.
- Cliquez sur **Supprimer** et confirmez pour effacer l’extension avec ses valeurs enregistrées.

Les projets conservent les objets créés par une extension.

## Si une extension pose problème

Une erreur apparaît dans la barre d’état et sous l’extension dans le gestionnaire d’extensions. Si l’éditeur devient inutilisable, appuyez sur **Ctrl/⌘+Alt+Maj+P** pour le recharger sans extensions. Si c’est encore possible, enregistrez d’abord votre projet.

Si des extensions ont empêché l’éditeur de démarrer complètement, elles sont en pause la fois suivante. Désactivez ou supprimez l’extension en cause, puis cliquez sur **Démarrer les extensions**. Une mise à jour de l’application peut aussi empêcher une extension de fonctionner ; demandez une nouvelle version à son auteur.

## Écrire votre propre extension

Cliquez sur **Écrire des extensions** dans le gestionnaire d’extensions pour ouvrir le guide du développeur, en anglais, avec des exemples d’extensions. Une connexion internet est nécessaire.
