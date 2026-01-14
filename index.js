// importing modules
import { connectionDB } from './config/db.js'
require('dotenv').config();

// importing packages
import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import cors from 'cors'

// Initialize express app
const app = express()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))