//go:build wasm

package main

import (
	"syscall/js"
)

func main() {
	a := NewApp()
	js.Global().Set("goGreet", js.FuncOf(func(this js.Value, args []js.Value) any {
		return a.Greet(args[0].String())
	}))
	select {}
}
