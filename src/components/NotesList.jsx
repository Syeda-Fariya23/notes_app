import React from 'react'
import NoteCard from './NoteCard'

const NotesList = ({ task, deleteNote }) => {

  return (
    <div className='w-full lg:w-1/2 lg:border-l-2 p-6 lg:p-10'>

      <h1 className='text-3xl font-bold'>
        Recent Notes
      </h1>

      <div className='flex flex-wrap justify-center lg:justify-start items-start gap-5 mt-5'>

        {task.map(function (elem, idx) {

          return (
            <NoteCard
              key={idx}
              elem={elem}
              idx={idx}
              deleteNote={deleteNote}
            />
          )

        })}

      </div>

    </div>
  )
}

export default NotesList