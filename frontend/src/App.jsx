import { Routes, Route, Link, Navigate } from 'react-router-dom';
import React from 'react'; 
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Materias from './pages/Materias.jsx';
import Estudiantes from './pages/Estudiantes.jsx';
import Matriculas from './pages/Matriculas.jsx';

function Nav(){
  const { user, logout, token } = useAuth();
  if(!token) return null;
  return (
    <nav>
      <Link to="/">Inicio</Link>
      <Link to="/materias">Materias</Link>
      <Link to="/estudiantes">Estudiantes</Link>
      <Link to="/matriculas">Matrículas</Link>
      <span style={{marginLeft:'auto'}}>Bienvenido – {user?.name}</span>
      <button className="btn" onClick={logout} style={{marginLeft:8}}>Salir</button>
    </nav>
  );
}

export default function App(){
  const { token } = useAuth();
  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/login" element={ token ? <Navigate to="/" replace/> : <Login/> } />
        <Route path="/" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="/materias" element={<ProtectedRoute><Materias/></ProtectedRoute>} />
        <Route path="/estudiantes" element={<ProtectedRoute><Estudiantes/></ProtectedRoute>} />
        <Route path="/matriculas" element={<ProtectedRoute><Matriculas/></ProtectedRoute>} />
      </Routes>
    </>
  );
}
