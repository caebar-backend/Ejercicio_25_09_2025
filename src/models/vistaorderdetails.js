const { DataTypes } = require('sequelize')
const sequelize = require('../config/connection')

const VistaOrderDetails = sequelize.define('vistaorderdetails', {
    OrderID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    ProductID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,

    },
    ProductName: {
        type: DataTypes.STRING(40),
        allowNull: false,
    },
    UnitPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    Quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
     },
},
{
    tableName: 'vistaorderdetails',
    timestamps: false,
}
)

module.exports = VistaOrderDetails