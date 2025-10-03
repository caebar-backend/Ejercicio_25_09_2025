const { Op } = require('sequelize')
const sequelize = require('../config/connection')
const VistaOrderDetails = require('../models/vistaorderdetails')


const getRoot = async (req, res) => {
    try {
        await sequelize.authenticate()
        console.log('Connection has been established successfully.')
        res.status(200).send('Hello World!')
    }
    catch (error){
        console.log(error)
        res.status(500).send('Error, SERVER IS NOT RUNNING --->  ' + error)
    }
}

const getOrders = async (req, res) => {
  const { orderId } = req.params;
  
  try {
    let whereCondition = {};
    let orderCondition = [['ProductID', 'DESC']];
    
    // a. Si recibe un número de orden, aplica filtro
    if (orderId) {
      whereCondition.OrderID = {
        [Op.eq]: orderId
      };
    }
    
    // b. Buscar en la vista SQL con las condiciones
    const orders = await VistaOrderDetails.findAll({
      where: whereCondition,
      order: orderCondition // c. Ordenar por ProductID descendente
    });
    
    // Manejo de casos donde no se encuentran resultados
    if (orders.length === 0) {
      const message = orderId 
        ? `No se encontró la orden con ID: ${orderId}`
        : 'No se encontraron órdenes de compra';
      
      return res.status(404).json({ error: message });
    }
    
    // Respuesta exitosa
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
    
  } catch (error) {
    console.error('Error al obtener órdenes:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor al obtener las órdenes',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = { getRoot, getOrders }