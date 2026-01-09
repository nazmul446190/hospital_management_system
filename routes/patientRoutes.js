const r = require("express").Router();
const c = require("../controllers/patientController");

r.get("/", c.listPage);
r.get("/data", c.data);
r.get("/add", c.addPage);
r.post("/add", c.add);
r.get("/edit/:id", c.editPage);
r.post("/edit/:id", c.edit);
r.get("/delete/:id", c.delete);

module.exports = r;
