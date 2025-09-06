import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addItem } from '../store/cartSlice.js'
export default function Product(){ const { id } = useParams(); 
const [product,setProduct]=useState(null);
 const [loading,setLoading]=useState(true); 
 const [error,setError]=useState(null); 
 const [qty,setQty]=useState(1);
  const dispatch=useDispatch();
   useEffect(()=>{ let mounted=true;
     setLoading(true);
      axios.get(`https://dummyjson.com/products/${id}`).then(res=>{ if(!mounted) return;
         setProduct(res.data); setError(null)}).catch(err=>{ if(!mounted) return; 
          setError(err.message||'Failed') }).finally(()=> mounted && setLoading(false));
           return ()=> mounted=false },[id]); function addToCart(){ if(!product) return;
             dispatch(addItem({ id: product.id, title: product.title, price: product.price, quantity: qty, thumbnail: product.thumbnail })); 
             alert('Added to cart'); 
            } if(loading) return <div>Loading...</div>;
             if(error) return <div className="text-red-600">Error: {error}</div>;
              if(!product) return null; return (
  <div className="grid md:grid-cols-3 gap-8">
    <div className="card overflow-hidden"><div className="h-96 bg-slate-100"><img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover" loading="lazy" /></div></div>
    <div className="md:col-span-2 space-y-4"><h1 className="text-2xl font-bold">{product.title}</h1><p className="text-slate-600">{product.brand} • {product.category}</p><div className="flex items-center gap-4"><div className="text-2xl font-bold"><span className="inr"></span>{product.price}</div><div className="text-sm text-slate-500">Rating: {product.rating}</div></div><p className="text-slate-700">{product.description}</p><div className="flex items-center gap-3 mt-4"><label className="text-sm">Qty</label><input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))} className="w-24 rounded-xl border px-3 py-2"/><button className="btn btn-primary" onClick={addToCart}>Add to Cart</button></div></div>
  </div>
) }
