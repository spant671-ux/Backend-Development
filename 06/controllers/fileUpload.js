const File = require("../models/File");
const cloudinary = require("cloudinary").v2;

//localFileUpload -> handler function

exports.localFileUpload = async (req, res) => {
    try{
        //fetch file from request
        const file = req.files.file;

        //create path where file needs to be stored on server
        let path = __dirname + "/files/" + Date.now() + `${file.name.split('.'[1])}`;

        //add path to the move function
        file.mv(path, (err) => {
            console.log(err);
        });

        //create a successful response
        res.json({
            success: true,
            message: "Local file uploaded successfully!"
        });
    }
    catch(error) {
        console.log(error);
    }
};

function isFileTypeSupported(type, supportedTypes){
    return supportedTypes.includes(type);
};

async function uploadFileToCloudinary(file, folder){
    const options = {folder};
    return await cloudinary.uploader.upload(file.tempFilePath, options);
};

//image upload handler
exports.imageUpload = async (req, res) => {
    try{
        //data fetch
        const {name, tags, email} = req.body;
        const file = req.files.imageFile;

        //validation
        const supportedTypes = ["jpg", "jpeg", "png"]
        const fileType = file.name.split(".")[1].toLowerCase();
        
        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success: false,
                message: "File type not supported"
            });
        }
        //if file format is supported
        const response = await uploadFileToCloudinary(file, "FileUploadApp");

    }
    catch(error){}
}