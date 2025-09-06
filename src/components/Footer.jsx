import React from 'react'
export default function Footer(){
  return (
    <footer className="mt-12 bg-white border-t border-slate-200">
      <div className="container py-6 text-sm text-slate-600 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Indian ShoppyGlobe</div>
        <div className="hidden sm:block">Made with ❤️ in India • React • Tailwind</div>
      </div>
    </footer>
  )
}
