import './App.css'
import useLocalStorage from './hooks/useLocalStorage';

function App() {
 
   const [name, setName] = useLocalStorage('username', '')
   const [id, setId] = useLocalStorage('userid' , '')
   const [phoneNo, setPhoneNo] = useLocalStorage('userphone', '')
  return (
    <>
      <div className='container'>
        <input type='text' placeholder='Enter the name: ' value={name} onChange={(e) => setName(e.target.value)}></input>
        <br/>
        <h2>Hello, {name}!</h2>
        <input type='text' placeholder='Enter your id: ' value={id} onChange={(e) => setId(e.target.value)}></input>
        <br/>
        <h2>Your id is: {id}</h2>
        <input type='number' placeholder='Enter your number: ' value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)}></input>
        <br/>
        <h2>Your Phone No is: {phoneNo}</h2>
      </div>
    </>
  )
}

export default App
