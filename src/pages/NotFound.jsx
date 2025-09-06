import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFound(){ return (<div className="text-center"><h1 className="text-4xl font-bold">404 — Page not found</h1><p className="mt-2 text-slate-600">Sorry, we couldn't locate that page.</p><Link to="/" className="btn btn-primary mt-4 inline-block">Go home</Link></div>) }
