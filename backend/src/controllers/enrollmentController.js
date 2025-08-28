import Enrollment from '../models/Enrollment.js';

export async function list(req,res,next){ try{ const items=await Enrollment.find().populate('estudiante').populate('materia'); res.json({ok:true,data:items}); }catch(e){next(e);}}
export async function create(req,res,next){ try{ const item=await Enrollment.create(req.body); res.status(201).json({ok:true,data:item}); }catch(e){next(e);}}
export async function update(req,res,next){ try{ const item=await Enrollment.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}); if(!item)return res.status(404).json({ok:false,error:'No encontrado'}); res.json({ok:true,data:item}); }catch(e){next(e);}}
export async function remove(req,res,next){ try{ const item=await Enrollment.findByIdAndDelete(req.params.id); if(!item)return res.status(404).json({ok:false,error:'No encontrado'}); res.json({ok:true,data:item}); }catch(e){next(e);}}
