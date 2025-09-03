
import React from 'react'
import { getNote, createNote, updateNote } from '../api'

export default function NoteEditor({ noteId, onSaved }) {
  const [title, setTitle] = React.useState('')
  const [content, setContent] = React.useState('')

  React.useEffect(() => {
    async function load() {
      if (!noteId) {
        setTitle('')
        setContent('')
        return
      }
      const n = await getNote(noteId)
      setTitle(n.title)
      setContent(n.content || '')
    }
    load()
  }, [noteId])

  async function save() {
    if (!title.trim()) { alert('Title required'); return }
    if (noteId) {
      await updateNote(noteId, { title, content })
    } else {
      await createNote({ title, content })
    }
    onSaved?.()
  }

  return (
    <div className="panel">
      <div className="panel-header">{noteId ? 'Edit Note' : 'New Note'}</div>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Content (Markdown supported)"/>
      <div className="actions">
        <button onClick={save}>Save</button>
      </div>
    </div>
  )
}
