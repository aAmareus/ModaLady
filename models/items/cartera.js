import mongoose from 'mongoose'

// generatin Schema from carteras item

const carteraSchema = new mongoose.Schema({
    // Content here **
    material: {
        type: String,
        required: true,
        default: 'Por definir'
    },
    color: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    }
})

module.exports = mongoose.model('carteras', carteraSchema)