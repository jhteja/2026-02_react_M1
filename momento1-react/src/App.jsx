import React from 'react';
import { Encabezado } from './components/Encabezado';
import { ListaUsuario } from './components/ListaUsuario';

function App() {
  return (
    <div>
      <Encabezado />
      <main style={{ padding: '20px' }}>
        <ListaUsuario />
      </main>
    </div>
  );
}

export default App;