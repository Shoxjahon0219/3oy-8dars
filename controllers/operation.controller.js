const Admin = require("../models/admin");
const Operation = require("../models/operation");
const Order = require("../models/order");

const CreateOperation = async (req, res) => {
  try {
    const { operation_date, adminId, orderId, statusId, description } =
      req.body;

    const newOperation = await Operation.create({
      operation_date,
      adminId,
      orderId,
      statusId,
      description,
    });

    res.status(201).send({
      message: "New Operation сreated successfuly",
      data: newOperation,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Operation created error" });
  }
};

const GetAllOperation = async (req, res) => {
  try {
    const Operations = await Operation.findAll({ include: [Admin, Order] });

    res.status(200).send({
      message: "Operations find successfuly",
      data: Operations,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Operations find error" });
  }
};

const GetOneOperation = async (req, res) => {
  try {
    const { id } = req.params;

    const operation = await Operation.findByPk(id);

    res.status(200).send({
      message: "Operation fetched successfuly",
      data: operation,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Operation fetched error" });
  }
};

const UpdateOperation = async (req, res) => {
  try {
    const {
      full_name,
      user_name,
      password,
      phone_number,
      email,
      tg_link,
      token,
      is_active,
    } = req.body;
    const { id } = req.params;

    const operation = await Operation.update(
      {
        full_name,
        user_name,
        password,
        phone_number,
        email,
        tg_link,
        token,
        is_active,
      },
      {
        where: { id },
        returning: true,
      }
    );

    res.status(200).send({
      message: "Operation updated successfuly",
      data: operation[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Operation updated error" });
  }
};

const DeleteOperation = async (req, res) => {
  try {
    const { id } = req.params;

    const operation = await Operation.destroy({ where: { id } });

    res.status(200).send({
      message: "Operation deleted successfuly",
      data: operation,
    });
  } catch (err) {
    res.status(500).send({ error: "Operation deleted error" });
  }
};

module.exports = {
  CreateOperation,
  GetAllOperation,
  GetOneOperation,
  UpdateOperation,
  DeleteOperation,
};
