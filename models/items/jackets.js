require('mongoose')

export const jacketsSchema = new mongoose.Schema({
    material: {
        type: String,
        required: true
    },

    color: {
        type: String,
        required: true
    },
    talla:{
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    }
    
})