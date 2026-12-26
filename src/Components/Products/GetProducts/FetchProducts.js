import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct } from '../../../features/productSlice'
import { useNavigate } from 'react-router-dom'
export default function AddOneProduct() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { loading } = useSelector((state) => state.products)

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
            navigate("/home")
        }
    }

    return (
        <div className='form'>
            <h1>Добавление</h1>

            <label>Бренд</label>
            <input placeholder='Введите бренд' value={brand} onChange={(e) => setBrand(e.target.value)} />

            <label>Модель</label>
            <input placeholder='Введите модель' value={model} onChange={(e) => setModel(e.target.value)} />

            <label>Название</label>
            <input placeholder='Введите название' value={title} onChange={(e) => setTitle(e.target.value)} />

            <label>Описание</label>
            <input placeholder='Введите описание' value={description} onChange={(e) => setDescription(e.target.value)} />

            <label>Цена</label>
            <input type="number" placeholder='Введите цену' value={price} onChange={(e) => setPrice(e.target.value)} />

            <label>Количество</label>
            <input type="number" placeholder='Введите количество' value={quantity} onChange={(e) => setQuantity(e.target.value)} />

            <label>Память</label>
            <input placeholder='Например: 18GB' value={storage} onChange={(e) => setStorage(e.target.value)} />

            <label>Цвет</label>
            <input placeholder='Введите цвет' value={color} onChange={(e) => setColor(e.target.value)} />
            <button disabled={loading} onClick={() => handleRegister()}>
                {loading ? "Загрузка..." : "Добавить"}
            </button>
        </div>
    )
}