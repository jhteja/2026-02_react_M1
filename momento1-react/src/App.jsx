import React from 'react';
import { NavBar } from './components/NavBar';
import { ListaUsuarios } from './components/ListaUsuario';

function App() {
  return (
    <div>
      <NavBar />
      <main style={{ padding: '20px' }}>
        <ListaUsuario />
      </main>
    </div>
  );
}

export default App;