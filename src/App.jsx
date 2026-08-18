import { useState } from 'react'
import './App.css'
import Register from './components/Register'
import Login from './components/Login'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Dashboard from './components/Dashboard'

function App() {
  return (
    <>
    <BrowserRouter>
          <Routes>
              <Route path='/'  element={<Register />}/>
              <Route path='/login'  element={<Login />}/>
              <Route path='/home'  element={<Dashboard />}/>
          </Routes>
    </BrowserRouter>
    </>
  )
}

export default App