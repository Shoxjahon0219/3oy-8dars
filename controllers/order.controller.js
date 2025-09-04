const { where } = require("sequelize");
const Client = require("../models/client");
const Currency_type = require("../models/currency_type");
const Order = require("../models/order");

const { Op } = require("sequelize");

const CreateOrder = async (req, res) => {
  try {
    const {
      product_link,
      quantity,
      sum,
      truck,
      description,
      clientId,
      currencyTypeId,
    } = req.body;

    const newOrder = await Order.create({
      product_link,
      quantity,
      sum,
      truck,
      description,
      clientId,
      currencyTypeId,
    });

    res.status(201).send({
      message: "New Order сreated successfuly",
      data: newOrder,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Order created error" });
  }
};

const GetAllOrder = async (req, res) => {
  try {
    const Orders = await Order.findAll({ include: [Client, Currency_type] });

    res.status(200).send({
      message: "Orders find successfuly",
      data: Orders,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Orders find error" });
  }
};

const GetOneOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id);

    res.status(200).send({
      message: "Order fetched successfuly",
      data: order,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Order fetched error" });
  }
};

const UpdateOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const Order = await Order.update(req.body, {
      where: { id },
      returning: true,
    });

    res.status(200).send({
      message: "Order updated successfuly",
      data: Order[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Order updated error" });
  }
};

const DeleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const Order = await Order.destroy({ where: { id } });

    res.status(200).send({
      message: "Order deleted successfuly",
      data: Order,
    });
  } catch (err) {
    res.status(500).send({ error: "Order deleted error" });
  }
};

module.exports = {
  CreateOrder,
  GetAllOrder,
  GetOneOrder,
  UpdateOrder,
  DeleteOrder,
};
