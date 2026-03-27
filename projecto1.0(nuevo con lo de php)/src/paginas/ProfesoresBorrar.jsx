import '../App.css'
import Navbar from "../components/Navbar";
import ProfesoresEliminados from '../components/ProfesoresEliminados';
import Boton3 from '../components/Boton3';

function ProfesoresBorrar(){
    return(
        <>
        <Navbar />
        <ProfesoresEliminados />

        <div className='Botones'>
            <Boton3 />
        </div>
        </>
    );
}

export default ProfesoresBorrar