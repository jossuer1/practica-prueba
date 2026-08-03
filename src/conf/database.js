const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Se logo la conexion con la base de datos");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
