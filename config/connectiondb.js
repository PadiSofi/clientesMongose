const mongoose = require('mongoose');

const URL = process.env.MONGODB_URL
const dbName = 'prueba107'
mongoose.connect(URL)

module.exports = mongoose;