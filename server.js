require('dotenv').config();
const http = require('http');
require('./config/dbConnect');


const app = require('./app/app');
const PORT = process.env.PORT || 3003;



// server
const server = http.createServer(app);
server.listen(PORT, console.log(`SERVER IS RUNNING ON PORT ${PORT}`));