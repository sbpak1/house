import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './NavBar'


function App() {
  const [count, setCount] = useState(0)

  return (

    <>
      <Navbar />
      <div>
        
      </div>

    </>
  )
}

export default App
