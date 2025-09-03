
import React from 'react'
import { useParams } from 'react-router-dom'
import { fetchShared } from '../api'

export default function SharedNoteView() {
  const { shareId } = useParams()
  const [note, setNote] = React.useState(null)
  const [err, setErr] = React.useState(null)

  React.useEffect(() => {
    async function load() {
      try {
        setNote(await fetchShared(shareId))
      } catch (e) {
        setErr('Not found')
      }
    }
    load()
  }, [shareId])

  if (err) return <div className="container"><h1>404</h1><p>Shared note not found.</p></div>
  if (!note) return <div className="container"><p>Loading...</p></div>

  return (
    <div className="container">
      <h1>{note.title}</h1>
      <pre className="shared">{note.content}</pre>
    </div>
  )
}
