import React from 'react'
import { useState } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../../features/authSlice'






export default function Auth() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {loading , error} = useSelector((state) =>{
        return state.auth
    })

    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
  

    const handleRegister = async ()=>{
        const result = await dispatch(loginUser({email , password }))
        if (loginUser.fulfilled.match(result)) {
            navigate("/")
        }
    }

    return (
    <form className='form' onSubmit={(e) => { e.preventDefault(); handleRegister() }}>
        <h1>Вход</h1>
        <label>Email</label>
        <input required type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Пароль</label>
        <input required type='password' minLength={6} placeholder='Пароль' value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button disabled={loading}>{loading ? "Загрузка..." : "Войти"}</button>
    </form>
  )
}
