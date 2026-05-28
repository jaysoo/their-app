# their-app

Example repo for **Ask questions across repos** (pattern transfer). READ-ONLY
in the workflow.

This team already migrated from the Next.js **Pages Router** to **TanStack
Router**. The migration is in the git history:
- commit 1: search page on the Pages Router (`pages/search.tsx`)
- commit 2: migrated to TanStack Router (`src/router.tsx`, `src/routes/`)

A pattern-transfer session reads this history and maps the steps onto
`our-app`, which is still on the Pages Router.
