const express = require('express');
const path = require('path');

const app = express();

const logRoutes = (req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};

app.use(logRoutes);

const pathToFrontend = path.join(__dirname, '../frontend/dist');

// generate middleware using the file path
const serveStatic = express.static(pathToFrontend);

// Register the serveStatic middleware before the remaining controllers
app.use(serveStatic);

const dosum1 = (req, res, next) => {
  res.send(`testing`)
}

const dosum2 = (req, res, next) => {
    res.send(`${req.method}, ${req.query}, ${req.originalUrl}`)
}

app.get('/api/respond', dosum1);
app.get('/api/checkRequest', dosum2);

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});