import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
const Login = () => {

  const [ email, setEmail ] = useState('')
  const [ senha, setSenha ] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()
  const handleLogin = async (e) => {
    e.preventDefault()
    console.log("Email: ", email, "SENHA: ", senha)
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {email, senha})
      
      if (res.data.success) {
          login(res.data.user, res.data.token)
          navigate("/dashboard")
      }
      
    } catch (error) {
      console.log("Erro ao realizar login", error)
    }
  }

  return (
    <div className='flex items-center rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-gray-600'>
        <div className="divinputlogin">
          <input onChange={(e) => setEmail(e.target.value)} type="text" name="email" id="email" placeholder='Digite seu E-mail' />
        </div>
        <div className="divinputsenha">
          <input onChange={(e) => setSenha(e.target.value)} type="password" name="senha" id="senha" placeholder='Digite sua senha' />
        </div>
        <button type="button" onClick={handleLogin}>Logar</button>
        <Link to='/register'>Cadastrar</Link>
    </div>
  )
}

export default Login