const Status = require("../models/status");

const CreateStatus = async (req, res) => {
  try {
    const { name, description } = req.body;
    const newStatus = await Status.create({
      name,
      description,
    });

    res.status(201).send({
      message: "New Status сreated successfuly",
      data: newStatus,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Status created error" });
  }
};

const GetAllStatus = async (req, res) => {
  try {
    const status = await Status.findAll();

    res.status(200).send({
      message: "Statuss find successfuly",
      data: status,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Statuss find error" });
  }
};

const GetOneStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const status = await Status.findByPk(id);

    res.status(200).send({
      message: "Status fetched successfuly",
      data: status,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Status fetched error" });
  }
};

const UpdateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const status = await Status.update(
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
      message: "Status updated successfuly",
      data: status[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Status updated error" });
  }
};

const DeleteStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const status = await Status.destroy({ where: { id } });

    res.status(200).send({
      message: "Status deleted successfuly",
      data: status,
    });
  } catch (err) {
    res.status(500).send({ error: "Status deleted error" });
  }
};

module.exports = {
  CreateStatus,
  GetAllStatus,
  GetOneStatus,
  UpdateStatus,
  DeleteStatus,
};
