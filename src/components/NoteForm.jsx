import React from 'react'

const NoteForm = ({
  title,
  setTitle,
  details,
  setDetails,
  submittHandler
}) => {

  return (
    <form
      onSubmit={submittHandler}
      className='flex w-full items-start p-6 lg:p-10 gap-4 flex-col'
    >

      <input
        type="text"
        className='px-5 w-full py-2 border-2 rounded outline-none font-medium'
        placeholder='Enter Task Heading'
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
        }}
      />

      <textarea
        className='px-5 w-full py-2 h-32 border-2 rounded outline-none font-medium'
        placeholder='Write Details'
        value={details}
        onChange={(e) => {
          setDetails(e.target.value)
        }}
      />

      <button
        className='bg-white font-medium w-full outline-none text-black px-5 py-2 rounded active:scale-95'
      >
        Add Note
      </button>

    </form>
  )
}

export default NoteForm