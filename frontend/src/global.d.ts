interface Window {
    __wasmReady: () => void;
    goGreet: (name: string) => string;
}