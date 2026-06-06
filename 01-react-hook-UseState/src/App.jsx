import { useState } from 'react';
import './App.css'

function App() {
 const [car, setCar] = useState({
  brand: 'Ferrari',
  model: 'Roma',
  color: 'Red',
  year: 2023
 });

 const changeColor = () => {
  setCar((prev) => {
    return {...prev, color: 'Blue'};
  })
 }

  return (
    <>
     <h1>My {car.brand}</h1>
     <h2>It is a {car.color} {car.model} From {car.year}!</h2>
     <button onClick={changeColor}>Bule</button>
    </>
  )
}

export default App
