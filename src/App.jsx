import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Hello from './Hello'
import DetailsPage from './Detailspage'
import Add from './Add'
import Delete from './Delete'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 
    <Routes>
      <Route path='/' element ={<Hello/>}/>
      <Route path='/detailspage' element ={<DetailsPage/>}/>
      <Route path='/adduser' element ={<Add/>}/>
      <Route path='/deleteuser' element ={<Delete/>}/>
    </Routes>
   
     
    </>
  )
}

export default App
