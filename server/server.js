const express = require('express');
const path = require('path');

const app = express();

const pathToFrontend = path.join(__dirname, '../frontend/dist');

// generate middleware using the file path
const serveStatic = express.static(pathToFrontend);

// Register the serveStatic middleware before the remaining controllers
app.use(serveStatic);
"build": "cd ../frontend && npm i && npm run build && cd ../server && npm i",
"start": "node serve.js"
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});