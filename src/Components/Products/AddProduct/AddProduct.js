import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct } from '../../../features/productSlice'
import { useNavigate } from 'react-router-dom'

export default function AddOneProduct() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { user } = useSelector((state) => state.auth)
    const [error, setError] = useState('')

    const [brand, setBrand] = useState('')
    const [model, setModel] = useState('')
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [quantity, setQuantity] = useState('')
    const [storage, setStorage] = useState('')
    const [color, setColor] = useState('')

    

    const handleRegister = async () => {
        
        const result = await dispatch(addProduct({ brand, model, title, description, price, quantity, storage, color }))
        if (addProduct.fulfilled.match(result)) {
            navigate("/")
        } else {
            setError(result.payload)
        }
    }

    return (
        <form className='form' onSubmit={(e) => { e.preventDefault(); handleRegister() }}>
            <h1>Добавление товара</h1>
            {user?.role !== 'admin' && <p className="error">
                {user?.email
                    ? `Вы вошли как ${user.email}, это не администратор. Выйдите и войдите под admin@mail.ru.`
                    : 'Войдите под аккаунтом администратора. Если уже вошли, нажмите «Выйти» и войдите снова.'}
            </p>}
            {error && <p className="error">{error}</p>}

            <label>Бренд</label>
            <input required placeholder='Введите бренд' value={brand} onChange={(e) => setBrand(e.target.value)} />

            <label>Модель</label>
            <input required placeholder='Введите модель' value={model} onChange={(e) => setModel(e.target.value)} />

            <label>Название</label>
            <input required placeholder='Введите название' value={title} onChange={(e) => setTitle(e.target.value)} />

            <label>Описание</label>
            <input required placeholder='Введите описание' value={description} onChange={(e) => setDescription(e.target.value)} />

            <label>Цена</label>
            <input required min="0" type="number" placeholder='Введите цену' value={price} onChange={(e) => setPrice(e.target.value)} />

            <label>Количество</label>
            <input required min="0" type="number" placeholder='Введите количество' value={quantity} onChange={(e) => setQuantity(e.target.value)} />

            <label>Память</label>
            <select required value={storage} onChange={(e) => setStorage(e.target.value)}>
                <option value="">Выберите объём</option>
                {['64GB', '128GB', '256GB', '512GB', '1TB'].map((v) => <option key={v}>{v}</option>)}
            </select>

            <label>Цвет</label>
            <input required placeholder='Введите цвет' value={color} onChange={(e) => setColor(e.target.value)} />
            <button disabled={user?.role !== 'admin'}>
                Добавить
            </button>
        </form>
    )
}