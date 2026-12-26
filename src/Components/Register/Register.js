import React from 'react'
import { useState } from 'react'
import { useDispatch , useSelector } from 'react-redux'

import { registerUser } from '../../features/authSlice'
import { useNavigate } from 'react-router-dom'
export default function Register() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {loading , error} = useSelector((state) =>{
        return state.auth
    })
    const [firstName , setFirstName] = useState('')
    const [lastName , setLastName] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [avatar , setAvatar] = useState('')

    const handleRegister = async ()=>{
        const result = await dispatch(registerUser({firstName, lastName , email , password, avatar  }))
        if (registerUser.fulfilled.match(result)) {
            navigate("/")
        }
    }

    return (
    <form className='form' onSubmit={(e) => { e.preventDefault(); handleRegister() }}>
        <h1>Регистрация</h1>
        <label>Имя</label>
        <input required placeholder='Имя' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <label>Фамилия</label>
        <input required placeholder='Фамилия' value={lastName} onChange={(e) => setLastName(e.target.value)} />
        <label>Email</label>
        <input required type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Пароль</label>
        <input required type='password' minLength={6} placeholder='Пароль' value={password} onChange={(e) => setPassword(e.target.value)} />
        <label>Аватар</label>
        <input placeholder='Ссылка на аватар (необязательно)' value={avatar} onChange={(e) => setAvatar(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button disabled={loading}>{loading ? "Загрузка..." : "Зарегистрироваться"}</button>
    </form>
  )
}
