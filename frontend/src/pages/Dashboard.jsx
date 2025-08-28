import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard(){
  const { user } = useAuth();

  const menuItems = [
    {
      title: 'Materias',
      description: 'Gestionar asignaturas y cursos académicos',
      path: '/materias',
      color: '#3b82f6',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: 'Estudiantes',
      description: 'Administrar información estudiantil',
      path: '/estudiantes',
      color: '#10b981',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    },
    {
      title: 'Matrículas',
      description: 'Control de inscripciones y registros',
      path: '/matriculas',
      color: '#8b5cf6',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      padding: '24px',
      background: 'var(--bg)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {/* Header Section */}
        <div style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03))',
          border: '1px solid rgba(255,255,255,.12)',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '32px',
          boxShadow: '0 20px 60px rgba(0,0,0,.4), 0 0 0 1px rgba(255,255,255,.05)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '16px'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              background: 'linear-gradient(135deg, var(--acc), #0ea5e9)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(56, 189, 248, .3)'
            }}>
              <svg width="24" height="24" fill="none" stroke="#001018" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h1 style={{
                margin: '0 0 8px',
                fontSize: '32px',
                fontWeight: '700',
                background: 'linear-gradient(135deg, var(--txt), rgba(229, 231, 235, .7))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ¡Bienvenido, {user?.name || 'Usuario'}! 👋
              </h1>
              <p style={{
                margin: '0',
                color: 'rgba(229, 231, 235, .7)',
                fontSize: '16px'
              }}>
                Sistema de Gestión Académica - Panel de Administración
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {menuItems.map((item, index) => (
            <Link 
              key={index}
              to={item.path}
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                background: 'linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.02))',
                border: '1px solid rgba(255,255,255,.08)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 10px 30px rgba(0,0,0,.35)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,.5)';
                e.currentTarget.style.border = `1px solid ${item.color}40`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,.35)';
                e.currentTarget.style.border = '1px solid rgba(255,255,255,.08)';
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: `0 8px 24px ${item.color}40`
                }}>
                  {item.icon}
                </div>
                <div style={{
                  color: 'rgba(229, 231, 235, .4)',
                  transition: 'all 0.3s ease'
                }}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              <h3 style={{
                margin: '0 0 8px',
                fontSize: '20px',
                fontWeight: '600',
                color: 'var(--txt)'
              }}>
                {item.title}
              </h3>
              
              <p style={{
                margin: '0',
                color: 'rgba(229, 231, 235, .6)',
                fontSize: '14px',
                lineHeight: '1.5'
              }}>
                {item.description}
              </p>

              {/* Barra de acento */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: `linear-gradient(90deg, ${item.color}, ${item.color}80)`,
                transform: 'scaleX(0)',
                transformOrigin: 'left',
                transition: 'transform 0.3s ease'
              }}></div>
            </Link>
          ))}
        </div>

        {/* Quick Stats Section */}
        <div style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.02))',
          border: '1px solid rgba(255,255,255,.08)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,.35)'
        }}>
          <h2 style={{
            margin: '0 0 20px',
            fontSize: '20px',
            fontWeight: '600',
            color: 'var(--txt)'
          }}>
            Acceso Rápido
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px'
          }}>
            {menuItems.map((item, index) => (
              <div key={index} style={{
                background: `${item.color}10`,
                border: `1px solid ${item.color}20`,
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: `${item.color}20`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.color
                }}>
                  {React.cloneElement(item.icon, { width: 16, height: 16 })}
                </div>
                <div>
                  <p style={{
                    margin: '0 0 2px',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: item.color
                  }}>
                    Gestión de {item.title}
                  </p>
                  <p style={{
                    margin: '0',
                    fontSize: '12px',
                    color: 'rgba(229, 231, 235, .5)'
                  }}>
                    {item.description.split(' ').slice(0, 3).join(' ')}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* Hover effect para las barras de acento */
        a:hover .accent-bar {
          transform: scaleX(1) !important;
        }
      `}</style>
    </div>
  );
}