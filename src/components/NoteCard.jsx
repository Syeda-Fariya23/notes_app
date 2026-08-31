import todo1 from '../assets/todo1.jpg'

const NoteCard = ({ elem, idx, deleteNote }) => {

  return (
    <div
    
      className='flex flex-col items-start relative h-60 w-40 rounded-2xl bg-cover bg-center py-10 px-7'
      style={{ backgroundImage: `url(${todo1})` }}
    >

      <h3 className='leading-tight text-xl font-bold text-black'>
        {elem.title}:
      </h3>

      <p className='font-medium leading-tight mt-2 p-2 text-gray-600 overflow-hidden'>
  {elem.details}
</p>

      <button
        onClick={() => {
          deleteNote(idx)
        }}
    
        className='absolute bottom-3 left-7 right-7 bg-pink-600 text-amber-100 py-0.5 text-xs rounded-xl font-black cursor-pointer active:scale-95'

      >
        Delete Note
      </button>

    </div>
  )
}

export default NoteCard