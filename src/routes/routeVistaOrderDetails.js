const express = require('express')
const router = express.Router()
const { getRoot, getOrders } = require('../controllers/controllerVistaOrderDetails')

router.get('/',getRoot)
router.get('/orders', getOrders)    
router.get('/orders/:orderId', getOrders)

module.exports = router

