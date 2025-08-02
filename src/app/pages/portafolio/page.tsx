'use client';
import Modal from '@/app/components/Modal';
import React, { useState } from 'react';

export default function EjemploModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Abrir Modal
      </button>

      <Modal open={isOpen} onClose={() => setIsOpen(false)}>
        <h2 className="text-xl font-semibold mb-4">Hola desde el Modal 👋</h2>
        <p>Este es un contenido reutilizable.</p>
        <button
          onClick={() => setIsOpen(false)}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Cerrar
        </button>
      </Modal>
    </div>
  );
}
