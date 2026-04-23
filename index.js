const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./db');

dotenv.config();

const app = express();
const PORT = 4000;

app.use(express.json());

// connect DB FIRST
const startServer = async () => {
  await connectDB(); 

  
  const userRouter = require('./router/userRouter');
  app.use('/api', userRouter);

  app.listen(PORT, () => {
    console.log("Server is running on port 4000");
  });
};

startServer();