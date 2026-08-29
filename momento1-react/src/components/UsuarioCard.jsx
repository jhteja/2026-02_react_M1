import React from 'react';

export const UsuarioCard = ({ usuario }) => {
  return (
    <div style={cardStyle}>
      <img src={usuario.foto} alt={usuario.nombre} style={avatarStyle} />
      <h3>{usuario.nombre}</h3>
      <p><strong>Profesión:</strong> {usuario.profesion}</p>
      <p><strong>Correo:</strong> {usuario.email}</p>
    </div>
  );
};

// Estilos básicos inline para previsualizar de inmediato
const cardStyle = {
  border: '1px solid #ccc',
  borderRadius: '8px',
  padding: '16px',
  margin: '10px',
  width: '250px',
  textAlign: 'center',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
};

const avatarStyle = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  objectFit: 'cover'
};