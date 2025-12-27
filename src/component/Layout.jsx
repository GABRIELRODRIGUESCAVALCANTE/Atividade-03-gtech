import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
  // Estilos definidos como objetos JavaScript
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh', // Força a altura a ser 100% da tela
    width: '100vw'      // Força a largura a ser 100% da tela
  };

  const headerStyle = {
    padding: '20px',
    backgroundColor: '#2c3e50',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between'
  };

  const mainStyle = {
    flex: 1, // O SEGREDO: Faz o conteúdo esticar para ocupar o espaço vazio
    padding: '20px',
    backgroundColor: '#f4f4f9'
  };

  const footerStyle = {
    padding: '20px',
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Meu Site React</div>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
          <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>Sobre</Link>
          <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contato</Link>
          <Link to="/user/1" style={{ color: 'white', textDecoration: 'none' }}>Perfil</Link>
        </nav>
      </header>

      <main style={mainStyle}>
        <Outlet />
      </main>

      <footer style={footerStyle}>
        <p>&copy; 2024 Rodapé Fixo</p>
      </footer>
    </div>
  );
};

export default Layout;