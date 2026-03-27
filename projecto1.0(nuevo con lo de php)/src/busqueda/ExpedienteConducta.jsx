import { useNavigate } from 'react-router-dom';
import './ExpedienteConducta.css';
import icono from '../assets/icon-icons(2).svg';
import fondo from '../assets/blue.png';
import 'bootstrap/dist/css/bootstrap.min.css';

const ExpedienteConducta = () => {
  const navigate = useNavigate();

  const handleBuscar = () => {
    const nie = document.querySelector('.exp-input')?.value || '';
    if (nie) {
      alert(`Buscando expediente para: ${nie}`);
    } else {
      alert('Por favor ingresa un NIE');
    }
  };

  // Generar partículas
  const particulas = [];
  for (let i = 0; i < 50; i++) {
    particulas.push({
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 5 + 2,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.3
    });
  }

  return (
    <div 
      className="position-relative vh-100 overflow-hidden"
      style={{ 
        backgroundImage: `url(${fondo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      
      {/* Capa de vidrio */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(2px)',
          zIndex: 0
        }}
      />

      {/* Partículas flotantes */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 1, pointerEvents: 'none' }}>
        {particulas.map((p, i) => (
          <div 
            key={i} 
            className="position-absolute rounded-circle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              opacity: p.opacity,
              animation: `flotar ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>

      {/* Contenido principal */}
      <div className="position-relative d-flex justify-content-center align-items-center min-vh-100 p-4" style={{ zIndex: 2 }}>
        <div className="expediente-card" style={{ maxWidth: '700px', width: '100%' }}>
          <div className="expediente-header" />
          <div className="expediente-contenido d-flex flex-column flex-md-row align-items-center gap-4 p-4">
            
            <div className="expediente-icono flex-shrink-0">
              <img src={icono} alt="icono" />
            </div>

            <div className="expediente-texto flex-grow-1 text-center text-md-start">
              <h1 className="mb-2">Expediente de Conducta</h1>
              <p className="mb-4">Consulta de Deméritos</p>

              <div className="expediente-buscador d-flex flex-column flex-sm-row gap-2 align-items-center">
                <input 
                  type="text" 
                  className="exp-input"
                  placeholder="NIE" 
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    outline: 'none',
                    fontSize: '14px',
                    background: 'white'
                  }}
                />
                <button 
                  className="exp-boton"
                  onClick={handleBuscar}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#4f7cff',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    transition: '0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#3a66e0'}
                  onMouseLeave={(e) => e.target.style.background = '#4f7cff'}
                >
                  
                  Buscar
                </button>

     
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes flotar {
            0% {
              transform: translate(0, 0) scale(1);
              opacity: 0.2;
            }
            25% {
              transform: translate(10px, -15px) scale(1.2);
              opacity: 0.8;
            }
            50% {
              transform: translate(-5px, -25px) scale(1);
              opacity: 0.6;
            }
            75% {
              transform: translate(8px, -10px) scale(1.1);
              opacity: 0.7;
            }
            100% {
              transform: translate(0, 0) scale(1);
              opacity: 0.2;
            }
          }
          
          .expediente-card {
            background: #d9dbe1;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            animation: fadeIn 0.8s ease;
          }
          
          .expediente-header {
            height: 60px;
            background: #0a1a3a;
          }
          
          .expediente-contenido {
            padding: 30px;
          }
          
          .expediente-icono {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: #0a1a3a;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .expediente-icono img {
            width: 45px;
            height: 45px;
          }
          
          .expediente-texto h1 {
            margin: 0;
            font-size: 32px;
            font-weight: 800;
            color: #0a1a3a;
            letter-spacing: 0.5px;
          }
          
          .expediente-texto p {
            margin: 5px 0 15px;
            font-size: 14px;
            font-weight: 600;
            color: #374151;
          }
          
          .exp-input:focus {
            border-color: #4f7cff;
            box-shadow: 0 0 0 2px rgba(79, 124, 255, 0.3);
          }
          
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          
          @media (max-width: 768px) {
            .expediente-contenido {
              text-align: center;
            }
            .expediente-buscador {
              flex-direction: column;
            }
            .exp-input {
              width: 100%;
            }
            .exp-boton {
              width: 100%;
            }
            
          }
        `}
      </style>
     
      
    </div>
  );
};

export default ExpedienteConducta;