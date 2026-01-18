import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import ConnectDB from './config/mongodb.js';

import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js';

const app = express();
const port = process.env.PORT || 4000;
ConnectDB();

app.use(express.json());
app.use(cookieParser());

const corsOptions = {
    origin: [
        'http://localhost:5173'   // your frontend (React, Vue, etc.)
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Length', 'X-Kuma-Revision'],
    credentials: true, // allows cookies/auth headers
};

app.use(cors(corsOptions));
// app.use(cors({ credentials: true }));

//API Endpoints
app.get('/', (req, res) => res.send("API Working"));
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

app.get('/test', (req, res) => res.send("Lasha, Giorgi and Dato will be successful"));


app.listen(port, () => {
    console.log(`Server is running on PORT: ${port}`);
})