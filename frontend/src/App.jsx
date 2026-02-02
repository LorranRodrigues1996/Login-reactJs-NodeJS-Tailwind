import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login'
import { Routes, Route, BrowserRouter } from "react-router";
import Register from './pages/Register'
import Dashboard from './components/dashboard/Dashboard'
import AuthContext from '../src/context/AuthContext.jsx'
function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login />}></Route>
      <Route path='/register' element={<Register />}></Route>
      <Route path='/dashboard' element={<Dashboard />}></Route>
    </Routes>
    </BrowserRouter>

  )
}

export default App
