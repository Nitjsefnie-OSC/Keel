# TypeScript CLI example

A dependency-free greeting program using Node.js 24.24 or newer. Its checked-in
`.keel/` records show a TypeScript entry point, local import relationships,
and review-only npm command plans.

Run these commands manually from this example directory:

```sh
npm start -- developer
npm test
keel verify --json
```

Keel verifies the local records, not the program's runtime behavior, and never
executes the recorded commands automatically.
