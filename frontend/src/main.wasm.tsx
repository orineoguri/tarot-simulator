import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { App } from './App'

window.__wasmReady = () => {
    ReactDOM.createRoot(document.getElementById('root')!).render(
        <React.StrictMode>
            <App greetFn={(name) => Promise.resolve(
                (window as any).goGreet(name)
            )} />
        </React.StrictMode>
    )
}