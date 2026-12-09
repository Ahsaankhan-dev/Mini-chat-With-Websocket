import app from "./app.js"
import DbConnect from "./config/DBConnect.js"




const PORT = process.env.PORT || 3000

const server =async () => {
    try {
        await DbConnect()
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.log('Error starting server:', error)
    }
}

server()
