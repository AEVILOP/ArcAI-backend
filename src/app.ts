import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const app: Application = express()

// Security middleware
app.use(helmet())

// CORS
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// Health check route
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok',
        message: 'ArcAI backend is running',
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    })
})

export default app
