const mongoose = require("mongoose");
require("dotenv").config();
const mongoURI=process.env.MONGOOSE_URL;
const connectToMongo = async () => {
  mongoose.set('strictQuery', true)
  await mongoose
    .connect(mongoURI)
    .then(console.log("database connected"))
    .catch((e) => {
      console.log(e);
    });
};
module.exports = connectToMongo;