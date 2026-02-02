require('mongoose')

const parfumSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        default: 'Perfume'
    },
    marca: {
        type: String,
        required: true,
    },
    volumen: {
        type: Number,
        required: true,
    },
    precio: {
        type: Number,
        required: true,
    }
})