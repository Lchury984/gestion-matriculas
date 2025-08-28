import { Navigate } from 'react-router-dom';
import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
export default function ProtectedRoute({children}){
  const { token } = useAuth();
  if(!token) return <Navigate to="/login" replace/>;
  return children;
}
