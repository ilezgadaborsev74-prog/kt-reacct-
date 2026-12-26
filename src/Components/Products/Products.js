import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProduct, fetchProducts } from '../../features/productSlice'

function Products() {
    const dispatch = useDispatch()
    const { products, loading, error } = useSelector((state) => state.products)
    const [deleteError, setDeleteError] = useState('')

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    const handleDelete = async (id) => {
        if (!window.confirm("Удалить товар?")) return
        setDeleteError('')
        const result = await dispatch(deleteProduct(id))
        if (!deleteProduct.fulfilled.match(result)) {
            setDeleteError(result.payload || "Ошибка удаления")
        }
    }

    return (
        <section className="catalog" id="catalog">
            <h2>Товары</h2>
            {deleteError && <p className="error">{deleteError}</p>}
            {loading && <p>Загрузка...</p>}
            {error && <p className="error">Ошибка: {error}</p>}
            {!loading && !error && products.length === 0 && <p>Товаров пока нет</p>}
            <div className="grid">
                {products.map((product) => (
                    <article className="card" key={product._id}>
                        <div className="card_art">
                            <div className="phone" />
                            <button className="card_close" title="Удалить товар" aria-label="Удалить товар"
                                onClick={() => handleDelete(product._id)}>×</button>
                            <span className="price"><b>${product.price}</b></span>
                        </div>
                        <h3>{product.title}</h3>
                        <p>{product.brand} {product.model}</p>
                        <p>{product.storage}, {product.color}. В наличии: {product.quantity}</p>
                        <p>{product.description}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Products
