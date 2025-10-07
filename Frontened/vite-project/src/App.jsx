import React from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from './Components/Home'
import Form from './Components/Form'
import { Link } from 'react-router-dom';


const App = () => {
  return (
    <BrowserRouter>

    <div className="flex justify-center items-center gap-8 bg-blue-600 py-4 shadow-md">
  <Link
    to="/home"
    className="text-white text-lg font-semibold hover:text-gray-200 transition"
  >
    Home
  </Link>

  <Link
    to="/new"
    className="text-white text-lg font-semibold hover:text-gray-200 transition"
  >
    Add Blog
  </Link>
</div>

    <Routes>
      <Route path="/home" element={<Home/>}/>
       <Route path="/" element={<Home/>}/>
       <Route path="/new" element={<Form/>}/>
    </Routes>
    </BrowserRouter>
   
  )
}

export default App