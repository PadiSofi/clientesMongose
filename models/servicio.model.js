const mongoose = require('mongoose');

const servicioPeluqueriaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'Esto es obligatorio']
    },

    descripcion: {
        type: String 
    },
    duracionMinutos: {
        type: Number,
        required: [true, 'Esto es obligatorio']
    },

    precio: {
        type: Number,
        required: [true, 'Esto es obligatorio']
    },

    categoria: { 
        type: String, 
        enum: ['corte', 'tintura', 'peinado', 'tratamiento', 'barberia', 'otros'],
        required: [true, 'Esto es obligatorio']} 
    });

module.exports = mongoose.model('Servicio', servicioPeluqueriaSchema);
