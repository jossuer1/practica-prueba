require("dotenv").config();

const app = require("./app.js");

const connectDB = require("./conf/database.js");

connectDB();

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
