const sequelize = require("sequelize");
const { Op } = require("sequelize");

const Client = require("../models/client");
const Order = require("../models/order");
const Status = require("../models/status");
const Operation = require("../models/operation");

const Aqilliy_sorov = async (req, res) => {
  try {
    const { zakaz = 0, ismi_bir_xarf = "%" } = req.query;

    const data = await Client.findAll({
      where: {
        full_name: {
          [Op.iLike]: `${ismi_bir_xarf}%`,
        },
      },
      include: [
        {
          model: Order,
          required: true,
          attributes: [],
          as: "orders",
        },
      ],
      attributes: [
        "id",
        "full_name",
        [sequelize.literal('COUNT("orders"."id")'), "order_count"],
      ],
      group: ["client.id"],
      having: sequelize.literal(`COUNT("orders"."id") > ${zakaz}`),
    });
    res.status(200).json({
      message: "Client fetched successfuly",
      data: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};

const Aqilliy_sorov2 = async (req, res) => {
  try {
    const { start, end } = req.body;

    const data = await Operation.findAll({
      where: {
        operation_date: {
          [Op.between]: [start, end],
        },
      },
      include: [
        {
          model: Status,
          attributes: [],
          where: { name: "Mijozga yetkazildi" },
        },
      ],
    });

    res.status(200).json({
      message: "Operation fetched successfuly",
      data: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};

const Aqilliy_sorov3 = async (req, res) => {
  try {
    const data = await Client.findAll({
      include: [
        {
          model: Order,
          as: "orders",
          attributes: [],
        },
      ],
      attributes: [
        "full_name",
        [sequelize.fn("COUNT", sequelize.col("orders.id")), "zakaz_soni"],
      ],
      group: ["client.id", "client.full_name"],
      order: [[sequelize.fn("COUNT", sequelize.col("orders.id")), "DESC"]],
      limit: 5,
      subQuery: false,
    });

    res.status(200).json({
      message: "Client fetched successfully",
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

const Aqilliy_sorov4 = async (req, res) => {
  try {
    const data = await Client.findAll({
      attributes: ["full_name", "phone_number"],
      include: [
        {
          model: Order,
          as: "orders",
          attributes: [],
          include: [
            {
              model: Status,
              as: "status",
              attributes: [],
              where: { name: "Yo'lda" },
            },
          ],
        },
      ],
    });
    res.status(200).json({
      message: "Client fetched successfully",
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  Aqilliy_sorov,
  Aqilliy_sorov2,
  Aqilliy_sorov3,
  Aqilliy_sorov4,
};
