import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// Define the User schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: false,
        default: "Invitado"
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'guest'],
        default: 'guest'
    }
})

// encrypt password before saving the user
userSchema.pre('save', async function(next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10)
})

// method to compare password
userSchema.methods.comparePassword = function(password) {
    return bcrypt.compare(password, this.password)
}

module.exports = mongoose.model('user', userSchema)