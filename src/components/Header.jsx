import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
function cls({isActive}){ return isActive ? 'navlink navlink-active' : 'navlink' }
export default function Header(){
  const count = useSelector(s=> s.cart.items.reduce((a,b)=>a+b.quantity,0))
  return (
    <header className="header">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md logo-pill text-white flex items-center justify-center font-bold">ISG</div>
          <div className="text-lg font-semibold">Indian ShoppyGlobe</div>
        </Link>
        <div className="flex-1 max-w-lg mx-4 hidden sm:block">
          <input placeholder="Search products, brands, 'phone'..." className="w-full rounded-full border border-slate-200 px-4 py-2" />
        </div>
        <nav className="flex items-center gap-2">
          <NavLink to="/products" className={cls}>Products</NavLink>
          <NavLink to="/cart" className={cls}>Cart ({count})</NavLink>
        </nav>
      </div>
    </header>
  )
}
