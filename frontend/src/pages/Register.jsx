import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
const Register = () => {
  const [ usuario, setUsuario ] = useState({
    nome: '',
    email: '',
    senha: ''
  })
  const [loading, setLoading] = useState(false)
  console.log("DADOS ENVIADOS PARA O BANCO: ", usuario)
  const handleRegistraUsuario = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/users/cadastrar',
        usuario
      )
      if(response.data.success){
        alert("Usuário cadastrado com sucesso")
      }
    } catch (error) {
      console.log("Erro ao cadastrar usuário ", error)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className='flex items-center rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-gray-600'>
        <div className="divinputusername">
          <input className='w-full px-3 py-2 border rounded' onChange={(e) => setUsuario({...usuario, nome: e.target.value})} type="text" name="nome" id="nome" placeholder='Digite seu nome' /> 
        </div>
        <div className="divinputemail">
          <input className='w-full px-3 py-2 border rounded' onChange={(e) => setUsuario({...usuario, email: e.target.value})} type="text" name="email" id="email" placeholder='Digite seu E-mail' />
        </div>
        <div className="divinputsenha">
          <input className='w-full px-3 py-2 border rounded' onChange={(e) => setUsuario({...usuario, senha: e.target.value})} type="password" name="senha" id="senha" placeholder='Digite sua senha' />
        </div>
        <Link to='/' >Voltar</Link>
        <button onClick={handleRegistraUsuario} type='submit' className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded transition-all'>Cadastrar</button>
    </div>
  )
}

export default Register