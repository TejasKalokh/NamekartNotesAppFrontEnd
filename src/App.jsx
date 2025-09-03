
import React from 'react'
import NoteList from './notes/NoteList'
import NoteEditor from './notes/NoteEditor'
import './styles.css'

export default function App() {
  const [selected, setSelected] = React.useState(null)
  const [refresh, setRefresh] = React.useState(0)
  return (
    <div className="container">
      <h1>Notes</h1>
      <div className="grid">
        <NoteList key={refresh} onSelect={setSelected} onChanged={()=>setRefresh(r=>r+1)} />
        <NoteEditor noteId={selected} onSaved={()=>setRefresh(r=>r+1)} />
      </div>
    </div>
  )
}
