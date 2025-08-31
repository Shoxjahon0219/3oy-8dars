const Currency_type = require("../models/currency_type");

const CreateCurrency_type = async (req, res) => {
  try {
    const { name, description } = req.body;
    const candidate = await Currency_type.findOne({ where: { name } });
    if (candidate) {
      return res.status(403).send({ message: "name is unique" });
    }
    const newCurrency_type = await Currency_type.create({
      name,
      description,
    });

    res.status(201).send({
      message: "New Currency_type сreated successfuly",
      data: newCurrency_type,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Currency_type created error" });
  }
};

const GetAllCurrency_type = async (req, res) => {
  try {
    const currency_type = await Currency_type.findAll();

    res.status(200).send({
      message: "Currency_types find successfuly",
      data: currency_type,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Currency_types find error" });
  }
};

const GetOneCurrency_type = async (req, res) => {
  try {
    const { id } = req.params;

    const currency_type = await Currency_type.findByPk(id);

    res.status(200).send({
      message: "Currency_type fetched successfuly",
      data: currency_type,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Currency_type fetched error" });
  }
};

const UpdateCurrency_type = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const currency_type = await Currency_type.update(
      {
        name,
        description,
      },
      {
        where: { id },
        returning: true,
      }
    );

    res.status(200).send({
      message: "Currency_type updated successfuly",
      data: currency_type[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Currency_type updated error" });
  }
};

const DeleteCurrency_type = async (req, res) => {
  try {
    const { id } = req.params;

    const Currency_type = await Currency_type.destroy({ where: { id } });

    res.status(200).send({
      message: "Currency_type deleted successfuly",
      data: Currency_type,
    });
  } catch (err) {
    res.status(500).send({ error: "Currency_type deleted error" });
  }
};

module.exports = {
  CreateCurrency_type,
  GetAllCurrency_type,
  GetOneCurrency_type,
  UpdateCurrency_type,
  DeleteCurrency_type,
};
