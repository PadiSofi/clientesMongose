const express = require('express');
// const clienteController = require('./controllers/cliente.controller')
const clienteController = require('./controllers/servicio.controller')

const app = express();
app.set('view engine', 'ejs');

app.use(express.json())
app.use(express.urlencoded({extended:false}))

function conectar(){
    const URL = process.env.MONGODB_URL
    const dbName = 'prueba107'
}
conectar();

app.get('/clientes', clienteController.listar)
app.get('/clientes/:correo', clienteController.consultarId)
app.post('/clientes', clienteController.registrar)
app.put('/clientes/:correo', clienteController.actualizar)
app.delete('/clientes/:correo', clienteController.eliminar)

//app.get('/servicios', )
app.get('/listadoclientes', (req,res) =>{
    const listado=clienteCrontroller.listar
    res.render('pages/index3',
        {clientes:listado}
    )
})

app.listen(process.env.PORT, ()=>{
    console.log("servidor en linea")
});