const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./order");

const Status = sequelize.define(
  "status",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
  }
);

Order.belongsTo(Status, { foreignKey: "statusId" });
Status.hasMany(Order, { foreignKey: "statusId" });

module.exports = Status;
