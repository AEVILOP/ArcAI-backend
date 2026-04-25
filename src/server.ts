import app from './app'

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
    console.log(`ArcAI backend running on port ${PORT}`)
    console.log(`Environment: ${process.env.NODE_ENV}`)
    console.log(`Health check: http://localhost:${PORT}/health`)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
    console.error('Unhandled rejection:', err.message)
    server.close(() => process.exit(1))
})

export default server