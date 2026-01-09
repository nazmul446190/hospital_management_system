const appointments = [];

module.exports = {
  appointments,
  add: (a) => appointments.push(a),
  update: (id, a) => appointments[id] = a,
  remove: (id) => appointments.splice(id, 1)
};
