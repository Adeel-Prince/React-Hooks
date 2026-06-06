import { useEffect, useLayoutEffect } from 'react';
import './App.css'

function App() {

  useEffect(()=> {
    console.log("Message from UseEffect");
  }, [])

  useLayoutEffect(()=> {
    console.log("Message from UseLayoutEffect");
  }, [])

  return (
    <div className='container'>
    <>
     <h2>Test Message</h2>
     {Array(40).fill('').map((item , index) =>(
      <li
     key={index}
     >{Math.pow(Math.random(), 10)}</li>))}
    </>
    </div>
  )
}

export default App
