import { useEffect, useRef, useState } from 'react';
import './App.css'

function App() {
 const [value, setValue]  = useState(0);
  const count = useRef(0);
  useEffect(()=>{
    count.current = count.current +1;
    // count.current = count.current -1;
  })
 return (
    <>
     <div className='counter-container'>
      <button className='counter-btn'
      onClick={()=> {setValue(prev => prev-1)}}>-1</button>
      <span className='counter-value'>{value}</span>
      <button className='counter-btn'
       onClick={() => {setValue(prev => prev+1)}}>+1</button>
       <h1>Render Count: {count.current} </h1>
     </div>
    </>
  )
}

export default App
