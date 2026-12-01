//create app
const express = require("express");
const app = express();

//find port
require("dotenv").config();
const PORT = process.env.PORT || 3000;

//add middlewares
app.use(express.json());
const fileUpload = require("express-fileupload");
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/"
}));

//connect to db
const db = require("./config/database");
db.connect();

//connect to cloud
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

//mount api route
const Upload = require("./routes/FileUpload");
app.use("/api/v1/upload", Upload);

//activate server
app.listen(PORT, () => {
    console.log(`App is running at PORT:${PORT}`);
});