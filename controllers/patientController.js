const model = require("../models/patientModel");

exports.listPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/patients/list.html");

exports.data = (req, res) => res.json(model.patients);

exports.addPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/patients/add.html");

exports.add = (req, res) => {
  model.add(req.body);
  res.redirect("/patients");
};

exports.editPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/patients/edit.html");

exports.edit = (req, res) => {
  model.update(req.params.id, req.body);
  res.redirect("/patients");
};

exports.delete = (req, res) => {
  model.remove(req.params.id);
  res.redirect("/patients");
};
