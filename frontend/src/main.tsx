import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { App } from './App'
import { Greet } from '../wailsjs/go/main/App'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App greetFn={(name) => Greet(name)} />
    </React.StrictMode>
)