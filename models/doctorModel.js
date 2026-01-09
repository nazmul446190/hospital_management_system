const doctors = [];

module.exports = {
  doctors,
  add: (d) => doctors.push(d),
  update: (id, d) => doctors[id] = d,
  remove: (id) => doctors.splice(id, 1)
};
