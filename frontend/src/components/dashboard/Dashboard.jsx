import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const { user, logout } = useAuth()
    const token = localStorage.getItem("token")
    const navigate = useNavigate()
    if (!token) {
        return navigate("/")
    }
  return (
    <div>
        {/* Bem-vindo: {user.nome} */}
        <button type="button" onClick={logout}>Sair</button>
    </div>
  )
}

export default Dashboard