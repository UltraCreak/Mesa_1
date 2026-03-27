import { useState } from 'react';
import icono from '../assets/icon-icons(1).svg';

const LoginButton = () => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    
    const inputs = document.querySelectorAll('input');
    const usuario = inputs[0]?.value || '';
    const password = inputs[1]?.value || '';
    
    setTimeout(() => {
      if (usuario === '1' || password === '1') {
        window.location.href = '/menu-profesor';
      } 
      else if (usuario === '2' || password === '2') {
        window.location.href = '/menu-alumno';
      }
      else if (usuario === '3' || password === '3') {
        window.location.href = '/MenuDirector';
      }
      else {
        alert('Acceso denegado. Debes ingresar el número 1,2 o 3');
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: '80%',
          padding: '18px 12px',
          background: loading ? 'linear-gradient(135deg, #4a4e69 0%, #5a4a6e 100%)' : 'linear-gradient(135deg, #667eea 0%, #d42fa3 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          fontSize: '18px',
          cursor: loading ? 'wait' : 'pointer',
          marginTop: '10px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          transition: 'all 0.3s ease',
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? (
          <>
            <span style={{
              display: 'inline-block',
              width: '18px',
              height: '18px',
              border: '2px solid white',
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite'
            }} />
            <b>Cargando...</b>
          </>
        ) : (
          <>
            <b>Iniciar Sesión</b>
            <img src={icono} alt="" style={{ width: '18px', height: '18px' }} />
          </>
        )}
      </button>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default LoginButton;