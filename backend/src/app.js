const express = require("express");
const bodyParser = require("body-parser");
const migration = require('./models/migration');
const cors = require('cors');
const userroutes = require("./routes/userroutes"); // Ini pusat semua rute kamu

const app = express();
const port = 3000;

migration();

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", userroutes);

app.listen(port, () => {
    console.log(`Jalan di port http://localhost:${port}`);
});