.PHONY: dev build-desktop build-wasm build

dev:
	wails dev

build-desktop:
	wails build

build-wasm:
	tinygo build -o web-dist/app.wasm -target wasm .
	cp $$(tinygo env TINYGOROOT)/targets/wasm_exec.js web-dist/
	cp frontend/dist/index.wasm.html web-dist/index.html
	cp -r frontend/dist/assets web-dist/

build: build-desktop build-wasm