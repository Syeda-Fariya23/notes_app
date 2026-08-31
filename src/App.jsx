import React, { useState } from 'react'
import NoteForm from './components/NoteForm'
import NotesList from './components/NotesList'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submittHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }
// for deleting the note and copying everything inside the task after deleting
  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='min-h-screen lg:flex bg-black text-white'>

      {/* LEFT SECTION */}
      <div className='w-full lg:w-1/2'>

        <h1 className='text-3xl font-bold px-6 pt-6 lg:px-10 lg:pt-10'>
          Add Notes
        </h1>

        <NoteForm
          title={title}
          setTitle={setTitle}
          details={details}
          setDetails={setDetails}
          submittHandler={submittHandler}
        />

      </div>

      {/* RIGHT SECTION */}
      <NotesList
        task={task}
        deleteNote={deleteNote}
      />

    </div>
  )
}

export default App