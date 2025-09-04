const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Admin = require("./admin");
const Order = require("./order");
const Status = require("./status");

const Operation = sequelize.define(
  "operation",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    operation_date: {
      type: DataTypes.DATEONLY,
    },
    description: {
      type: DataTypes.STRING(2000),
      defaultValue: "Operation",
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
  }
);

Admin.belongsToMany(Order, { through: Operation });
Order.belongsToMany(Admin, { through: Operation });

Operation.belongsTo(Admin);
Operation.belongsTo(Order);

Status.hasMany(Operation);
Operation.belongsTo(Status);

module.exports = Operation;
