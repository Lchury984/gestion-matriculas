import React, { createContext, useContext, useState } from 'react';

const AuthCtx = createContext();
export function useAuth(){ return useContext(AuthCtx); }
export default function AuthProvider({children}){
  const [user,setUser] = useState(()=> JSON.parse(localStorage.getItem('user')||'null'));
  const [token,setToken] = useState(()=> localStorage.getItem('token'));
  const login = (p)=>{
    localStorage.setItem('token', p.token);
    localStorage.setItem('user', JSON.stringify(p.user));
    setToken(p.token); setUser(p.user);
  };
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null); };
  return <AuthCtx.Provider value={{user,token,login,logout}}>{children}</AuthCtx.Provider>;
}
