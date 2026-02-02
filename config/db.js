require('mongoose')

const connectionDB = async () => {
    // send a connection to the database
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Database connected successfully')
    } catch (e) {
        // if don't connect, show the error
        console.error('Database connection error:', e)
        throw new Error('Database connection failed')
    }
}

module.exports = connectionDB;