import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed , setNumberAllowed] = useState(false)
  const [charAllowed , setCharAllowed] = useState(false)
  const [password , setPassword] = useState('')

  const passwordRef = useRef(0)


  const generatePassword = useCallback(() => {
    let pass = ''
    let str = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (numberAllowed) str += '0123456789'
    if (charAllowed) str += '!@#$%^&*()_+[]{}|<>?'
    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length)+1
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length, numberAllowed, charAllowed])

  useEffect(() => {
    generatePassword()
  },[length , numberAllowed , charAllowed])

  const copyytoClipboard = () => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()

  }


  return (
    <div className='w-full  max-w-md mx-auto shadow-md rounded-lg px-4 bg-green-100 text-black-400' >
      <h1>Password Generator</h1>
      <div className='flex flex-col gap-4'>
        <input
          type="text"
          value={password}
          className='outline-none bg-blue-300 text-blue-900 p-2 rounded-md'
          placeholder='Password'
          readOnly
          ref={passwordRef}
          
        />
        <button
          className='bg-blue-300 text-blue-900 p-2 rounded-md hover:bg-yellow-400 transition-colors'
          onClick={copyytoClipboard}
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
          <label htmlFor="number">Numbers</label>
        </div>
        <div>
          <input 
          type="checkbox"
          defaultChecked={charAllowed}
          onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label htmlFor="characters">Character</label>
        </div>
      </div>
    </div>
  )
}

export default App
