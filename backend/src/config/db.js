import mongoose from 'mongoose';

export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  console.log('🔎 MONGO_URI configured?', !!uri);
  if (!uri) throw new Error('MONGO_URI no configurado');

  try {
    // Más tiempo para la selección del server y forzar IPv4 si hay problemas de DNS
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 30000, family: 4 });
    console.log('🗄️  MongoDB conectado');
  } catch (err) {
    console.error('❌ Error al conectar a MongoDB:', err);
    throw err;
  }
}