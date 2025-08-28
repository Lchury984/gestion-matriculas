import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login(){
  const [email, setEmail] = useState('admin@demo.com');
  const [clave, setClave] = useState('Admin1234');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  async function onSubmit(e){
    e.preventDefault();
    setLoading(true); 
    setError('');
    try{
      const { data } = await api.post('/auth/login', { email, clave });
      if(data.ok){
        login({ token: data.data.token, user: data.data.user });
        nav('/', { replace: true });
      }else{
        setError(data.error || 'Error de autenticación');
      }
    }catch(err){
      setError(err?.response?.data?.error || 'Error de red');
    }finally{ 
      setLoading(false); 
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03))',
        border: '1px solid rgba(255,255,255,.12)',
        borderRadius: '20px',
        padding: '32px',
        boxShadow: '0 20px 60px rgba(0,0,0,.4), 0 0 0 1px rgba(255,255,255,.05)'
      }}>
        
        {/* Header con icono */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            background: 'linear-gradient(135deg, var(--acc), #0ea5e9)',
            borderRadius: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 8px 32px rgba(56, 189, 248, .3)'
          }}>
            <svg width="28" height="28" fill="none" stroke="#001018" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 style={{ 
            margin: '0 0 8px', 
            fontSize: '24px', 
            fontWeight: '600',
            background: 'linear-gradient(135deg, var(--txt), rgba(229, 231, 235, .7))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Iniciar Sesión
          </h2>
          <p style={{ 
            margin: '0', 
            color: 'rgba(229, 231, 235, .6)', 
            fontSize: '14px' 
          }}>
            Accede a tu cuenta para continuar
          </p>
        </div>

        <form onSubmit={onSubmit} style={{ display: 'grid', gap: '20px' }}>
          
          {/* Campo Email */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '6px',
              color: 'rgba(229, 231, 235, .8)'
            }}>
              Correo electrónico
            </label>
            <div style={{ position: 'relative' }}>
              <svg style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '16px',
                color: 'rgba(229, 231, 235, .4)'
              }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
              <input 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="admin@demo.com" 
                type="email" 
                required 
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 40px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,.12)',
                  background: 'rgba(255,255,255,.03)',
                  color: 'var(--txt)',
                  fontSize: '14px',
                  transition: 'all 0.2s ease'
                }}
                onFocus={e => {
                  e.target.style.border = '1px solid var(--acc)';
                  e.target.style.background = 'rgba(255,255,255,.06)';
                }}
                onBlur={e => {
                  e.target.style.border = '1px solid rgba(255,255,255,.12)';
                  e.target.style.background = 'rgba(255,255,255,.03)';
                }}
              />
            </div>
          </div>

          {/* Campo Contraseña */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '6px',
              color: 'rgba(229, 231, 235, .8)'
            }}>
              Contraseña
            </label>
            <div style={{ position: 'relative' }}>
              <svg style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '16px',
                color: 'rgba(229, 231, 235, .4)'
              }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <input 
                value={clave} 
                onChange={e => setClave(e.target.value)} 
                placeholder="••••••••" 
                type="password" 
                required 
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 40px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,.12)',
                  background: 'rgba(255,255,255,.03)',
                  color: 'var(--txt)',
                  fontSize: '14px',
                  transition: 'all 0.2s ease'
                }}
                onFocus={e => {
                  e.target.style.border = '1px solid var(--acc)';
                  e.target.style.background = 'rgba(255,255,255,.06)';
                }}
                onBlur={e => {
                  e.target.style.border = '1px solid rgba(255,255,255,.12)';
                  e.target.style.background = 'rgba(255,255,255,.03)';
                }}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              background: 'rgba(239, 68, 68, .1)',
              border: '1px solid rgba(239, 68, 68, .2)',
              color: '#fecaca',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {error}
            </div>
          )}

          {/* Botón de envío */}
          <button 
            className="btn" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '15px',
              fontWeight: '600',
              borderRadius: '12px',
              background: loading ? 'rgba(56, 189, 248, .6)' : 'linear-gradient(135deg, var(--acc), #0ea5e9)',
              border: 'none',
              color: '#001018',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: loading ? 'none' : '0 4px 20px rgba(56, 189, 248, .3)'
            }}
            onMouseEnter={e => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 30px rgba(56, 189, 248, .4)';
              }
            }}
            onMouseLeave={e => {
              if (!loading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 20px rgba(56, 189, 248, .3)';
              }
            }}
          >
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(0, 16, 24, .3)',
                  borderTop: '2px solid #001018',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                Iniciando sesión...
              </div>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: '24px',
          fontSize: '12px',
          color: 'rgba(229, 231, 235, .5)'
        }}>
          Sistema de Gestión de Matrículas 
        </div>

      </div>

      {/* Animación de spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}