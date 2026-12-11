# Portfolio LadyCreAItive — règles du repo

@AGENTS.md

## Règles Git (obligatoires)
- Auteur et committer : korarasane-boop <238317635+korarasane-boop@users.noreply.github.com>.
- N'ajoute JAMAIS de ligne « Co-Authored-By », « Claude-Session », « Generated with Claude Code »
  ni aucune mention de Claude/Anthropic dans les messages de commit, titres ou descriptions de PR.
- Messages de commit en français, format Conventional Commits. Hook : `git config core.hooksPath .githooks`.

## Projet
- Source de vérité du design : prototype Figma v5 (DN3deUpjfUQ3kqpF4sBjxr). Tout ce qui y est est codé.
- Les éléments pas encore fournis restent écrits `{{comme ça}}` ; on les remplace uniquement à leur place.
- Textes de l'interface : `messages/en.ts` (défaut) et `messages/fr.ts`. Données : `content/site.ts`.
- Ajouter une langue : un code dans `lib/i18n.ts` + un fichier `messages/<code>.ts`.
- Mots en italique serif : `*mot*` dans les textes (composant `Mix`).
- Commandes : `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm build`.
