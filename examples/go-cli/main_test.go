package main

import "testing"

func TestGreet(t *testing.T) {
	if got := greet("developer"); got != "Hello, developer!" {
		t.Fatalf("greet = %q, want %q", got, "Hello, developer!")
	}
}
