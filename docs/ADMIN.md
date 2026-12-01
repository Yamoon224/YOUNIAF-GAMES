# Espace administrateur

L'espace `/admin` est réservé à la fondatrice. Il s'active avec le backend (voir `SUPABASE.md`).

## Mise en route (une seule fois)
1. Exécutez `supabase/migrations/0001_comptes_scores.sql` puis `0002_admin.sql` dans l'éditeur SQL de Supabase.
2. Créez votre compte joueur normalement sur le site (bouton « Connexion » → « Créer un compte »).
3. Dans l'éditeur SQL, déclarez-vous administratrice (remplacez l'adresse) :
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'votre-adresse@exemple.com';
   ```
4. Reconnectez-vous, puis ouvrez `/admin`.

Pour retirer un accès : `delete from public.admins where user_id = (select id from auth.users where email = '...');`

## Ce que permet l'administration
| Onglet | Fonctions |
|---|---|
| Tableau de bord | Inscrits, parties, joueurs actifs, durée moyenne, taux de retour, parties par jour, jeux populaires |
| Jeux | Modifier un jeu (nom, description, univers, statut, règles, couverture), **ajouter un jeu** en définissant un emplacement « À définir », activer/désactiver, rétablir l'original |
| Joueurs | Rechercher, suspendre / réactiver un compte |
| Scores | Consulter les derniers scores par jeu, supprimer un score suspect |
| Contenu | Bandeau d'annonce affiché sur tout le site |

## Règles importantes
- **« Disponible » est réservé aux jeux réellement jouables.** Un jeu n'obtient ce statut qu'une fois son code ajouté au site (liste `playableSlugs` dans `src/data/games.ts`, composant dans `src/games/`, ligne dans la table `game_rules`). L'interface et la base refusent ce statut sinon.
- Désactiver un jeu le masque au public, bloque sa fiche et suspend l'enregistrement de ses scores.
- Suspendre un joueur retire ses scores des classements et l'empêche d'en enregistrer ; ses données restent conservées.
- Les 40 emplacements sont fixés par le catalogue du code : l'admin définit les emplacements libres, il n'en crée pas de nouveaux.

## Sécurité
- Le contrôle d'accès est fait **par la base de données** : l'interface masquée n'est qu'un confort. Un compte non administrateur reçoit « Accès refusé » à chaque appel, même s'il contourne l'écran.
- La table `admins` n'est lisible par personne depuis le navigateur ; seule la fonction `is_admin()` répond oui/non.
- Un administrateur ne peut pas être suspendu. Les couvertures sont limitées à 2 Mo (WebP, PNG, JPEG) et à un envoi par l'administrateur.
- Activez la double authentification sur le compte Supabase et sur le compte administrateur dès que possible.

## Limites actuelles
- Les visiteurs non connectés, les revenus et les partenaires ne sont pas mesurés (ni outil d'audience, ni paiement avant la phase 6).
- Les quatre univers sont fixes ; l'admin change l'univers d'un jeu mais ne crée pas de nouvel univers.
