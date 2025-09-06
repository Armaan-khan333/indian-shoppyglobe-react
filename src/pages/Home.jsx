import React from 'react'
import { Link } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import ProductCard from '../components/ProductCard.jsx'
export default function Home(){ const { products, loading } = useProducts(); const featured = products.slice(0,6); return (
  <div className="space-y-8">
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
      <div className="md:col-span-2 card card-body">
        <h1 className="text-4xl font-bold">Indian ShoppyGlobe — Shop Local, Shop Smart</h1>
        <p className="mt-2 text-slate-600">A beginner-friendly India-themed e-commerce replica inspired by Amazon & Flipkart.</p>
        <div className="mt-4 flex gap-3"><Link to="/products" className="btn btn-primary">Browse Products</Link><Link to="/cart" className="btn btn-ghost">View Cart</Link></div>
      </div>
      <div className="card p-4"><h3 className="font-semibold">Why choose ISG?</h3><ul className="mt-2 text-sm text-slate-600 space-y-1"><li>Localized prices (INR)</li><li>Fast UI, mobile friendly</li><li>Beginner-ready code</li></ul></div>
    </section>
    <section>
      <h2 className="text-xl font-semibold mb-4">Featured</h2>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">{featured.map(p=> <ProductCard key={p.id} p={p} />)}</div>
      )}
    </section>
  </div>
) }
