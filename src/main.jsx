import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'


// 1. Find the <div> from the HTML
const rootElement = document.getElementById('root')

// 2. Create the React Root
const root = createRoot(rootElement)

// 3. Render the App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)