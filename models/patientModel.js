const patients = [];

module.exports = {
  patients,
  add: (p) => patients.push(p),
  update: (id, p) => patients[id] = p,
  remove: (id) => patients.splice(id, 1)
};
