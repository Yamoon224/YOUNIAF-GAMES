# Activer les comptes, les scores et le classement (Supabase)

Sans configuration, le site fonctionne en **mode invité** : tous les jeux sont jouables et le meilleur score reste sur l'appareil.
Les comptes, le classement et les favoris s'activent dès que le site est relié à un projet Supabase.

## 1. Créer le projet
1. Créez un compte sur https://supabase.com puis un nouveau projet (choisissez une région proche de vos joueurs).
2. Ouvrez **SQL Editor**, collez le contenu de `supabase/migrations/0001_comptes_scores.sql` et exécutez-le.
   Cela crée les tables (profils, scores, favoris), les règles de sécurité et la fonction qui contrôle chaque score.

## 2. Relier le site
1. Dans Supabase : **Project Settings → API**. Copiez l'URL du projet et la clé publique (« anon » / « publishable »).
2. Copiez `.env.example` en `.env` et collez-y ces deux valeurs. Ne publiez jamais le fichier `.env`.
3. Sur l'hébergement, ajoutez les mêmes deux variables d'environnement, puis redéployez.
4. Ne copiez **jamais** la clé « service_role » dans le site.

## 3. Réglages conseillés dans Supabase
- **Authentication → Providers → Email** : laissez la confirmation d'e-mail activée (recommandé).
- **Authentication → URL Configuration** : renseignez l'adresse du site (ex. https://www.youniafgames.com).
- **Authentication → Rate limits** : gardez les limites par défaut.

## Sécurité des scores
- Le navigateur ne peut **pas** écrire dans la table des scores. Il appelle `submit_score`, qui refuse :
  les utilisateurs non connectés, les scores supérieurs au maximum possible du jeu, les parties plus courtes que le minimum,
  et les durées annoncées plus longues que le temps réellement écoulé depuis le dernier score.
- Les limites de chaque jeu sont dans la table `game_rules` (`max_score`, `min_duration_s`, `max_per_second`, `ref_score`).
  Ajoutez une ligne à chaque nouveau jeu : sans elle, ses scores sont refusés.
- Limite connue : ces jeux tournent dans le navigateur, un joueur déterminé peut donc encore fabriquer un score *plausible*.
  Pour un classement doté (compétitions sponsorisées), il faudra rejouer les parties côté serveur.
