import User from '../models/User.js';
import { comparePassword } from '../utils/password.js';
import { signToken } from '../utils/token.js';

export async function login(req,res,next){
  try{
    const { email, clave } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(401).json({ ok:false, error:'Usuario o contraseña incorrectos.' });
    const ok = await comparePassword(clave, user.passwordHash);
    if(!ok) return res.status(401).json({ ok:false, error:'Usuario o contraseña incorrectos.' });
    const token = signToken({ id:user.id, name:user.name, email:user.email });
    res.json({ ok:true, data:{ token, user:user.toJSON() } });
  }catch(e){ next(e); }
}
