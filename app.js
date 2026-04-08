const fs = require('node:fs');
const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server);

const port = 3000;

const folderName = "./UserGames"

try {
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
  }
} catch (err) {
  console.error(err);
}

//sends requested files to the client
app.use('/',express.static(join(__dirname,'client')))

server.listen(port, () => {
  console.log(`server running at http://localhost:${port}`);
});