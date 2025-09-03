
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import SharedNoteView from './shared/SharedNoteView'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/p/:shareId" element={<SharedNoteView />} />
    </Routes>
  </BrowserRouter>
)
