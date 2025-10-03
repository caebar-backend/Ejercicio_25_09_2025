const sequelize = require('./src/config/connection')
const routeVistaOrderDetails = require('./src/routes/routeVistaOrderDetails')
const express = require('express')
const app = express()

process.loadEnvFile()

const puerto = process.env.PORT

let BD_OK = false

app.use(express.json())

app.use(async (req, res, next) => {
    try {
        if (!BD_OK) {
            await sequelize.authenticate()
            BD_OK = true
        }
        next()
    } catch (error) {
        res.status(500).json({ error: 'Error al conectar a la base de datos' })
    }
})

app.use('/vista', routeVistaOrderDetails)

app.listen(puerto, () => {
    console.log(`Server is running on port ${puerto}`)
    console.log('Server is running on port 3000')
})