const mongoose = require("mongoose");
const nodemailer = require("../config/nodemailer");

const fileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String
    },
    tags: {
        type: String
    },
    email: {
        type: String
    }
});

//post middleware
fileSchema.post("save", async function(doc){
    try{
        //send mail
        let info = await nodemailer.sendMail({
            from: `Wow Code`,
            to: doc.email,
            subject: "New file uploaded on Cloudinary",
            html: `<h2>Hello, Whats up!</h2> <p>File Uploaded</p> View here: <a href="${doc.imageUrl}">Link</a>`
        });
    }
    catch(error){
        console.error(error);
    }
})

const File = mongoose.model("File", fileSchema);
module.exports = File;