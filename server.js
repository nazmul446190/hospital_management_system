const express = require("express");
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); // serve CSS

// Routes
app.use("/doctors", require("./routes/doctorRoutes"));
app.use("/patients", require("./routes/patientRoutes"));
app.use("/appointments", require("./routes/appointmentRoutes"));

// Home page
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/views/home.html");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});