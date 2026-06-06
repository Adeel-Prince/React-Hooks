import { useMemo, useState } from 'react';
import './App.css'

function App() {

  const [number, setNumber] = useState(0);
  const [counter, setCounter] = useState(0);

  function cubnum(num){
    console.log("Calculation Done!");
    return Math.pow(num, 3)
  }
  const result = useMemo(()=> cubnum(number), [number]);
  return (
    <div className='container'>
    <>
     <input type='number' value={number} onChange={(e) => {setNumber(e.target.value)}}></input>
     <h1>cube of the Number is: {result}</h1>
    </>
    <button onClick={()=>{setCounter(counter+1)}}>Counter++</button>
    <h1>Counter: {counter}</h1>
    </div>
  )
}

export default App
