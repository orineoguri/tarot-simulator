# 타로카드 시뮬레이션 프로젝트

## About

타로카드의 스프레드를 시뮬레이션 하는 프로젝트 입니다. 단일코드 베이스로 데스크톱 버전(wails)과 웹 버전(wasm) 배포를 동시에 하는것을 목표로 합니다.

## 기능 추가

최대한 코드베이스를 통일하는것을 목표로 하지만, 최소한의 진입점 구분은 필요하기 때문에 불가피하게 일부 함수는 수동으로 추가되어야 합니다.

#### 1\. `app.go`
```go
func (a *App) DrawCard() Card {
    return a.deck.Draw()
}
```

#### 2\. `main_wasm.go`
```go
js.Global().Set("goDrawCard", js.FuncOf(func(this js.Value, args []js.Value) any {
    return a.DrawCard()
}))
```

#### 3\. `frontend/src/global.d.ts`
```ts
interface Window {
    __wasmReady: () => void
    goGreet: (name: string) => string
    goDrawCard: () => Card   // 추가
}
```

#### 4\. `frontend/src/App.tsx`
```tsx
interface Props {
    greetFn: (name: string) => Promise<string>
    drawCardFn: () => Promise<Card>   // 추가
}
```

#### 5\. `frontend/src/main.tsx`
```tsx
import { Greet, DrawCard } from '../wailsjs/go/main/App'

<App
    greetFn={(name) => Greet(name)}
    drawCardFn={() => DrawCard()}   // 추가
/>
```

#### 6\. `frontend/src/main.wasm.tsx`
```tsx
<App
    greetFn={(name) => Promise.resolve(window.goGreet(name))}
    drawCardFn={() => Promise.resolve(window.goDrawCard())}   // 추가
/>
```
#### 요약
```
app.go           → 메서드 추가
main_wasm.go     → js.Global().Set() 등록
global.d.ts      → window 타입 선언
App.tsx          → Props 인터페이스 추가
main.tsx         → Wails import + Props 전달
main.wasm.tsx    → window.goXxx Props 전달
```

## 빌드 및 배포

wasm 버전은 wails 배포시 자동생성되는 일부 파일에 의존하고 있습니다. 반드시 wails의 배포가 선행되어야 합니다.

wails 버전은 /build/bin 아래에, wasm 버전은 /web-dist 아래에 생성됩니다.
