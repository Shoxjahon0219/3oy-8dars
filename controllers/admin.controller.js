const { sendErrorResponse } = require("../helpers/send.error.response");
const Admin = require("../models/admin");
const bcrypt = require("bcrypt");

const CreateAdmin = async (req, res) => {
  try {
    const {
      full_name,
      user_name,
      password,
      confirm_password,
      phone_number,
      email,
      tg_link,
      is_active,
      describtion,
    } = req.body;

    const candidate = await Admin.findOne({ where: { email } });
    if (candidate) {
      return sendErrorResponse({ message: "Email is unique" }, res, 403);
    }

    if (password !== confirm_password) {
      return sendErrorResponse({ message: "Parollar mos emas" }, res, 400);
    }

    const hashedPass = await bcrypt.hash(password, 7);

    const newAdmin = await Admin.create({
      full_name,
      user_name,
      password: hashedPass,
      phone_number,
      email,
      tg_link,
      is_active,
      describtion,
    });

    res.status(201).send({
      message: "New Admin сreated successfuly",
      data: newAdmin,
    });
  } catch (err) {
    return sendErrorResponse(err, res, 500);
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
