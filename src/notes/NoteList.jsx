
import React from 'react'
import { listNotes, deleteNote, toggleShare } from '../api'

export default function NoteList({ onSelect, onChanged }) {
  const [notes, setNotes] = React.useState([])

  async function load() {
    setNotes(await listNotes())
  }
  React.useEffect(() => { load() }, [])

  async function handleDelete(id) {
    await deleteNote(id)
    await load()
    onChanged?.()
  }

  async function handleShare(n) {
    const updated = await toggleShare(n.id, !n.public)
    await load()
    onChanged?.()
    if (updated.shareId) {
      const url = `${window.location.origin}/p/${updated.shareId}`
      await navigator.clipboard.writeText(url)
      alert('Share URL copied: ' + url)
    } else {
      alert('Sharing disabled for this note.')
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">All Notes</div>
      <ul className="list">
        {notes.map(n => (
          <li key={n.id} className="list-item">
            <button onClick={()=>onSelect(n.id)} className="link">{n.title}</button>
            <div className="spacer" />
            <button onClick={()=>handleShare(n)}>🔗</button>
            <button onClick={()=>handleDelete(n.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
