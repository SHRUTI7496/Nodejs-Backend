require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");
connectDB();
//  const PORT = process.env.PORT || 3001;
const PORT = 3001;

app.listen(PORT, () => console.log(`Example app listening on port ${PORT}`));
