// importing modules
require('dotenv').config();
require('./config/db.js')

// importing packages
// import mongoose from 'mongoose'
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')


// Initialize express app
const app = express()

// Show message in console while initializing the server
console.log('Server loading')

// Middlewares
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req, res) => {
    res.status(200).send(
        '<h1>API running successfully</h1>'
    )
})

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})