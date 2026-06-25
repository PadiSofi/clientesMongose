const modeloServicio = require('../models/servicio.model')

exports.listar = async (req, res) => {
  try {
    const servicios = await modeloServicio.find()
    res.json(servicios)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.consultarId = async (req, res) => {
  try {
    const servicio = await modeloServicio.findById(req.params.id)
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio no encontrado' })
    }
    res.json(servicio)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.registrar = async (req, res) => {
  try {
    let servicioNuevo = {
      nombre:           req.body.nombre,
      descripcion:      req.body.descripcion,
      duracionMinutos:  req.body.duracionMinutos,
      precio:           req.body.precio,
      categoria:        req.body.categoria
    }
    const servicio = await modeloServicio.create(servicioNuevo)
    res.status(201).json(servicio)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.actualizar = async (req, res) => {
  try {
    let servicioActualizado = {
      nombre:           req.body.nombre,
      descripcion:      req.body.descripcion,
      duracionMinutos:  req.body.duracionMinutos,
      precio:           req.body.precio,
      categoria:        req.body.categoria
    }
    const servicio = await modeloServicio.findByIdAndUpdate(
      req.params.id,
      { $set: servicioActualizado },
      { new: true, runValidators: true }
    )
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio no encontrado' })
    }
    res.json(servicio)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.eliminar = async (req, res) => {
  try {
    const servicio = await modeloServicio.findByIdAndDelete(req.params.id)
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio no encontrado' })
    }
    res.json({ mensaje: 'Servicio eliminado correctamente', data: servicio })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}