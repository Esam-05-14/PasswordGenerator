import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed , setNumberAllowed] = useState(false)
  const [charAllowed , setCharAllowed] = useState(false)
  const [password , setPassword] = useState('')


  return (
    <div className='w-full  max-w-md mx-auto shadow-md rounded-lg px-4 bg-amber-950 text-orange-400' >
      <h1>Password Generator</h1>
      <div className='flex flex-col gap-4'>
        <input
          type="text"
          value={password}
          className='outline-none bg-amber-800 text-orange-400 p-2 rounded-md'
          placeholder='Password'
          readOnly
          
        />
        <button
          className='bg-amber-700 text-orange-400 p-2 rounded-md hover:bg-amber-600 transition-colors'
        >Copy</button>

        
      </div>
      <div 
       className='flex flex-col gap-4 mt-4'>
        <div>
          <input type="range" 
          min={6}
          max={20}
          value={length}
          className='cursor-pointer'
          onChange={(e) => setLength(e.target.value)}/>
          
          <label htmlFor="length">Length: {length}</label>
          
        </div>
        <div>
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label htmlFor="length">Length: {length}</label>
          
        </div>
      </div>
    </div>
  )
}

export default App
