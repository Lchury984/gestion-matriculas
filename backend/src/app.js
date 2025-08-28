import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import errorHandler from './middlewares/error.js';


const app = express();
app.use(cors({
  origin: [
    'http://localhost:5173',                    // Desarrollo
    'https://gestion-matriculas.vercel.app'    // Tu frontend desplegado
  ],
  credentials: true  // Para que funcione con Authorization headers
}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => res.json({ ok: true, service: 'matriculas-api' }));

app.use('/api/auth', authRoutes);
app.use('/api/estudiantes', studentRoutes);
app.use('/api/materias', subjectRoutes);
app.use('/api/matriculas', enrollmentRoutes);


app.use(errorHandler);

export default app;
