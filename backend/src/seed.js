import 'dotenv/config';
import connectDB from './config/db.js';
import { hashPassword } from './utils/password.js';
import User from './models/User.js';
import Student from './models/Student.js';
import Subject from './models/Subject.js';
import Enrollment from './models/Enrollment.js';

async function run(){
  await connectDB();
  await Promise.all([User.deleteMany({}), Student.deleteMany({}), Subject.deleteMany({}), Enrollment.deleteMany({})]);


 

  
  const admin = await User.create({ name:'Axel', email:'axel@axel.com', passwordHash: await hashPassword('123456') }); //await User.create({ name:'Admin', email:'admin@admin', passwordHash: await hashPassword('Admin1234') });
  const operador = await User.create({ name:'Christian', email:'christian.marquez@epn.com', passwordHash: await hashPassword('123456') });

  const students = await Student.insertMany([
    { cedula:'0101010101', nombres:'Juan', apellidos:'Perez', email:'juan@example.com', telefono:'099111222' },
    { cedula:'0202020202', nombres:'Ana', apellidos:'Lopez', email:'ana@example.com', telefono:'098333444' }
  ]);

  const subjects = await Subject.insertMany([
    { codigo:'MAT101', nombre:'Matemática I', creditos:3 },
    { codigo:'PROG201', nombre:'Programación II', creditos:2 }
  ]);

  console.log('✅ Seed completado', { admin: admin.email, students: students.length, subjects: subjects.length });
  process.exit(0);
}
run().catch(e=>{ console.error(e); process.exit(1); });
