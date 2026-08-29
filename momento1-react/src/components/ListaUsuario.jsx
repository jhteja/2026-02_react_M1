import React, { useState } from 'react';
import { usuarios as datosIniciales } from "../data/listaUsuario.js";
import { UsuarioCard } from './UsuarioCard';

export const ListaUsuario = () => {
  
  const [usuarios] = useState(datosIniciales);

  return (
    <section>
      <h2>Lista de Profesionales en Tecnología</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {usuarios.map((usuario) => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </section>
  );
};