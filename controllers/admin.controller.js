const Admin = require("../models/admin");

const CreateAdmin = async (req, res) => {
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
      describtion,
    } = req.body;
    const candidate = await Admin.findOne({ where: { email } });
    if (candidate) {
      return res.status(403).send({ message: "Email is unique" });
    }
    const newAdmin = await Admin.create({
      full_name,
      user_name,
      password,
      phone_number,
      email,
      tg_link,
      token,
      is_active,
      describtion,
    });

    res.status(201).send({
      message: "New Admin сreated successfuly",
      data: newAdmin,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Admin created error" });
  }
};

const GetAllAdmin = async (req, res) => {
  try {
    const Admins = await Admin.findAll();

    res.status(200).send({
      message: "Admins find successfuly",
      data: Admins,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Admins find error" });
  }
};

const GetOneAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findByPk(id);

    res.status(200).send({
      message: "Admin fetched successfuly",
      data: admin,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Admin fetched error" });
  }
};

const UpdateAdmin = async (req, res) => {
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

    const admin = await Admin.update(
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
      message: "Admin updated successfuly",
      data: admin[1][0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Admin updated error" });
  }
};

const DeleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.destroy({ where: { id } });

    res.status(200).send({
      message: "Admin deleted successfuly",
      data: admin,
    });
  } catch (err) {
    res.status(500).send({ error: "Admin deleted error" });
  }
};

module.exports = {
  CreateAdmin,
  GetAllAdmin,
  GetOneAdmin,
  UpdateAdmin,
  DeleteAdmin,
};
