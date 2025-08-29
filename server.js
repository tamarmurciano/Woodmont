const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, images, etc.)
app.use(express.static(__dirname));

// Handle form submission
app.post("/submit-form", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Form submitted:", name, email, message);
  res.send(`
    <h1>Thank you, ${name}!</h1>
    <p>We received your message and will reply to <strong>${email}</strong> soon.</p>
    <a href='/index.html'>Return Home</a>
  `);
});

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));