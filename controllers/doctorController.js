const model = require("../models/doctorModel");

exports.listPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/doctors/list.html");

exports.data = (req, res) => res.json(model.doctors);

exports.addPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/doctors/add.html");

exports.add = (req, res) => {
  model.add(req.body);
  res.redirect("/doctors");
};

exports.editPage = (req, res) =>
  res.sendFile(process.cwd() + "/views/doctors/edit.html");

exports.edit = (req, res) => {
  model.update(req.params.id, req.body);
  res.redirect("/doctors");
};

exports.delete = (req, res) => {
  model.remove(req.params.id);
  res.redirect("/doctors");
};
