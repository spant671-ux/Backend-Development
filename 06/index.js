//create app
const express = require("express");
const app = express();

//find port
require("dotenv").config();
const PORT = process.env.PORT || 3000;

//add middlewares
app.use(express.json());

app.listen(PORT, () => {
    console.log(`App is running at PORT:${PORT}`)
})