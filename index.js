require('dotenv').config();

const dns = require('node:dns');
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require('express');
const cors = require('cors');
const profileRoutes = require('./routes/profileRoutes')
const errorMiddleware = require('./middleware/errorMiddleware');
require('./config/db');


const profileServer = express();


profileServer.use(cors());
profileServer.use(express.json());
profileServer.use('/api/profiles', profileRoutes);
profileServer.use('/uploads', express.static('./uploads'));
profileServer.use(errorMiddleware);



profileServer.get('/', (req, res) => {
    res.status(200).send('User Profile API started successfully');
});

// Port
const PORT = process.env.PORT || 3000;

profileServer.listen(PORT, () => {
    console.log(`User Profile Server started running at PORT: ${PORT}`);
});