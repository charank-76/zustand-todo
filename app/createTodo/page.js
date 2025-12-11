'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import todoStore from '../dataStore/page'

function CreateTodoPage() {
  const router = useRouter()
  const { addTodo } = todoStore()
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  
  const handleSubmit = () => {
    addTodo({ name, status })
    router.push('/todos')
  }
  
  return (
    <div>
      <div>Create Todo</div>
      <div className="flex flex-col">
        <input 
          placeholder="Todo" 
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input 
          placeholder="Status" 
          value={status}
          onChange={e => setStatus(e.target.value)}
        />
        <button 
        className='p-2 m-2  bg-blue-600 text-white'
        onClick={handleSubmit}>
          Create Todo
        </button>
      </div>
    </div>
  )
}

export default CreateTodoPage