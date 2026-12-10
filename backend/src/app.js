import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import router from './routes/auth.routes.js'

dotenv.config()

const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  optionsSuccessStatus: 200,
  credentials: true,
}

const app = express()
app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())

app.use('/api',router)

export default app