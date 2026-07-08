import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCircle } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="text-xl font-semibold tracking-wide">MENSWEAR</Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About Us</Link>
          <Link to="/testimonials" className="hover:underline">Testimonials</Link>
          <Link to="/contact" className="hover:underline">Contact Us</Link>
         <Link  to="" className="hover:opacity-70 transition-opacity" aria-label="My account">
    <UserCircle size={24} />
  </Link>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setOpen(true)} className="p-2" aria-label="Open menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <div className={`fixed inset-y-0 left-0 z-50 transform bg-black w-72 border-r border-gray-800 transition-transform ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-800">
          <div className="font-semibold">Menu</div>
          <button onClick={() => setOpen(false)} aria-label="Close" className="p-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M6 6l12 12M6 18L18 6"/></svg>
          </button>
        </div>

        <nav className="p-4 space-y-3">
          <Link onClick={() => setOpen(false)} to="/" className="block">Home</Link>
          <Link onClick={() => setOpen(false)} to="/about" className="block">About Us</Link>
          <Link onClick={() => setOpen(false)} to="/testimonials" className="block">Testimonials</Link>
          <Link onClick={() => setOpen(false)} to="/contact" className="block">Contact Us</Link>
    
        </nav>
      </div>

      {open && <div className="fixed inset-0 bg-black/60 z-40" onClick={() => setOpen(false)} />}
    </header>
  );
}