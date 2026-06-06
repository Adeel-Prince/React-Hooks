import { useCallback, useState } from 'react'
import './App.css'
import Header from './components/Header';

function App() {
  const [count, setCount] = useState(0)

  const newFn = useCallback(()=>{},[])

  return (
    <div className='container'>
    <>
    <Header newFn={newFn}/>
      <h1>{count}</h1>
      <button onClick={()=> {setCount(Prev => Prev+1)}}>Click Here...</button>
    </>
    </div>
  )
}

export default App
