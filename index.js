const express = require('express');
const { connect } = require('./utils/db');

connect();

const server = express();
const PORT = 3000;

server.use(express.json());

const movieRoutes = require('./routes/movie.routes');

server.use('/movies', movieRoutes);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});