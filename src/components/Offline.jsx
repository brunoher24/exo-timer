import React from 'react';

function Offline() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1>🔌 Mode hors-ligne</h1>
      <p>Pas de connexion internet.</p>
      <p>Certaines fonctionnalités sont toujours accessibles hors-ligne.</p>
      <button 
        onClick={() => window.location.reload()}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Re-charger
      </button>
    </div>
  );
}

export default Offline;