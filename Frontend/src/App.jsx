import React from 'react'
import Navbar from "./components/Navbar"
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
const [m1,m2,m3,m4,m5] = [10,20,30,40,50];
const {name,age} = {name:"vikraam",age:24};
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home name="vikraam" age={24}/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/service' element={<Service/>}/>
      </Routes>
    </div>
  )
}

export default App