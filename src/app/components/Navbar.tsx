'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import ImageIcon from '../../../public/icon_logo.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const router = [
    { ruta: "/", label: "Inicio" },
    { ruta: "/nosotros", label: "¿Quiénes sómos?" },
    { ruta: "/blog", label: "Blog" },
    { ruta: "/servicios", label: "Servicios" },
    { ruta: "/proyectos", label: "Proyectos" }
  ];

  const routerExtras = [
    { ruta: "/contacto", label: "Contacto" },
    { ruta: "/ver-cv", label: "Descargar CV" }
  ];

  return (
    <nav className='bg-slate-950 p-4'>
      <div className='flex justify-between items-center'>
        <div className='flex items-center space-x-2'>
          <Image src={ImageIcon} alt='Logo' width={80} height={50} />
          <h2 className='text-2xl text-white cursor-pointer'>FQR.</h2>
        </div>

        <button
          className='text-white md:hidden'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className='hidden md:flex space-x-4'>
          {router.map((link, index) => (
            <li key={index}>
              <Link className='p-2 text-white hover:bg-blue-900 rounded-md transition-all' href={link.ruta}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className='hidden md:flex gap-2'>
          {routerExtras.map((link, index) => (
            <Link
              key={index}
              className='p-2 text-white hover:bg-blue-900 rounded-md transition-all'
              href={link.ruta}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {menuOpen && (
        <div className='md:hidden mt-4 space-y-2'>
          {router.map((link, index) => (
            <Link
              key={index}
              className='block p-2 text-white hover:bg-blue-900 rounded-md transition-all'
              href={link.ruta}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <hr/>
          {routerExtras.map((link, index) => (
            <Link
              key={index}
              className='block p-2 text-white hover:bg-blue-900 rounded-md transition-all'
              href={link.ruta}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
