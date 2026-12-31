# Go CLI example

A dependency-free greeting program using Go 1.22 or newer. Its checked-in
`.keel/` records show a Go entry point and review-only test and build plans
derived from `go.mod`.

Run these commands manually from this example directory:

```sh
go run . developer
go test ./...
keel verify --json
```

Keel verifies the local records, not the program's runtime behavior, and never
executes the recorded commands automatically.
