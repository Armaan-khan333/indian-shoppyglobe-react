// src/components/ProductCard.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../store/cartSlice.js' // adjust path if needed

export default function ProductCard({ p }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  // image fallback & safe values
  const img = p?.thumbnail || `https://picsum.photos/seed/${p?.id}/400/300`
  const price = Number(p?.price || 0)

  function handleAddToCart(e) {
    // Prevent any parent link click (if card is clickable)
    if (e && e.stopPropagation) e.stopPropagation()

    // Dispatch addItem to Redux. Structure: {id, title, price, quantity, thumbnail}
    dispatch(addItem({
      id: p.id,
      title: p.title,
      price: price,
      quantity: 1,
      thumbnail: p.thumbnail || img
    }))

    // small feedback: show "Added" for 1.5s
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="card hover:shadow-lg transition transform hover:-translate-y-0.5">
      <div className="h-48 bg-slate-100 overflow-hidden">
        <img
          src={img}
          alt={p?.title}
          className="w-full h-full object-cover transform transition duration-300 hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="card-body">
        <h3 className="text-lg font-semibold">{p?.title}</h3>
        <p className="text-sm text-slate-600">{p?.brand} • {p?.category}</p>

        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-bold"><span className="inr" />{price}</div>
          <div className="text-xs text-slate-500">Rating: {Math.round(p?.rating || 0)}</div>
        </div>

        <p className="mt-3 text-sm text-slate-600 line-clamp-3">{p?.description}</p>

        <div className="mt-4 flex items-center gap-3">
          {/* View details */}
          <Link to={`/product/${p?.id}`} className="btn btn-primary" onClick={(e) => e.stopPropagation()}>
            View
          </Link>

          {/* Add to cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={added}
            aria-label={`Add ${p?.title} to cart`}
            className={`btn ${added ? 'btn-ghost opacity-80 cursor-default' : 'btn-ghost'}`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
