const Client = require("../models/client");

const CreateClient = async (req, res) => {
  try {
    const { full_name, phone_number, email, address, location } = req.body;
    const candidate = await Client.findOne({ where: { email } });
    if (candidate) {
      return res.status(403).send({ message: "Email is unique" });
    }
    const newClient = await Client.create({
      full_name,
      phone_number,
      email,
      address,
      location,
    });

    res.status(201).send({
      message: "New Client сreated successfuly",
      data: newClient,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Client created error" });
  }
};

const GetAllClient = async (req, res) => {
  try {
    const clients = await Client.findAll();

    res.status(200).send({
      message: "Clients find successfuly",
      data: clients,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Clients find error" });
  }
};

const GetOneClient = async (req, res) => {
  try {
    const { id } = req.params;

    const client = await Client.findByPk(id);

    res.status(200).send({
      message: "Client fetched successfuly",
      data: client,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Client fetched error" });
  }
};

const UpdateClient = async (req, res) => {
  try {
    const body = req.body;
    const { id } = req.params;

    const client = await Client.update(body, {
      where: { id },
      returning: true,
    });

    res.status(200).send({
      message: "Client updated successfuly",
      data: client[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Client updated error" });
  }
};

const DeleteClient = async (req, res) => {
  try {
    const { id } = req.params;

    const client = await Client.destroy({ where: {id} });

    res.status(200).send({
      message: "Client deleted successfuly",
      data: client,
    });
  } catch (err) {
    res.status(500).send({ error: "Client deleted error" });
  }
};

module.exports = {
  CreateClient,
  GetAllClient,
  GetOneClient,
  UpdateClient,
  DeleteClient,
};
