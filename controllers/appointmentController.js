const aModel = require("../models/appointmentModel");
const dModel = require("../models/doctorModel");
const pModel = require("../models/patientModel");

exports.listPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/appointments/list.html");

exports.data = (req, res) =>
  res.json({
    appointments: aModel.appointments,
    doctors: dModel.doctors,
    patients: pModel.patients
  });

exports.addPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/appointments/add.html");

exports.add = (req, res) => {
  aModel.add(req.body);
  res.redirect("/appointments");
};

exports.editPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/appointments/edit.html");

exports.edit = (req, res) => {
  aModel.update(req.params.id, req.body);
  res.redirect("/appointments");
};

exports.delete = (req, res) => {
  aModel.remove(req.params.id);
  res.redirect("/appointments");
};
