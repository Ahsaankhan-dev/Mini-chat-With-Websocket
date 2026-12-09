import app from "./app.js"




const PORT = process.env.PORT || 3000

const server = () => {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.log('Error starting server:', error)
    }
}

server()
