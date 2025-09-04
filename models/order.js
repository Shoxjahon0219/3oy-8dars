const { DataTypes, UUIDV4 } = require("sequelize");
const sequelize = require("../config/db");
const Client = require("./client");
const Currency_type = require("./currency_type");

const Order = sequelize.define(
  "order",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    unique_id: {
      type: DataTypes.UUID,
      defaultValue: UUIDV4,
    },
    product_link: {
      type: DataTypes.STRING(2000),
      unique: true,
    },
    quantity: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    sum: {
      type: DataTypes.DECIMAL(15, 2),
    },
    truck: {
      type: DataTypes.STRING(30),
    },
    description: {
      type: DataTypes.TEXT,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

Client.hasMany(Order, { as: "orders", foreignKey: "clientId" });
Order.belongsTo(Client, { as: "client", foreignKey: "clientId" });

Currency_type.hasMany(Order);
Order.belongsTo(Currency_type);

module.exports = Order;
