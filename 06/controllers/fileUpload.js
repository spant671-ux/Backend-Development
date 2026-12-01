const File = require("../models/File");
const cloudinary = require("cloudinary").v2;

//localFileUpload -> handler function

exports.localFileUpload = async (req, res) => {
    try{
        //fetch file from request
        const file = req.files.file;

        //create path where file needs to be stored on server
        let path = __dirname + "/files/" + Date.now() + `${file.name.split('.')[1]}`;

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

async function uploadFileToCloudinary(file, folder, quality){
    const options = {folder};
    if(quality){
        options.quality = quality;
    }
    options.resource_type = "auto";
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

        //save entry in db
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        })

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image successfully uploaded"
        });

    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

exports.videoUpload = async (req, res) => {
    try{
        const{name, tags, email} = req.body;
        const file = req.files.videoFile;

        const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.')[1].toLowerCase();

        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success: false,
                message: "File type not supported"
            });
        }

        const response = await uploadFileToCloudinary(file, "FileUploadApp");

        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Video uploaded successfully"
        });
    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

exports.imageSizeReducer = async (req, res) => {
    try{
        const {name, tags, email} = req.body;
        const file = req.files.imageFile;

        const supportedTypes = ["jpg", "jpeg", "png"]
        const fileType = file.name.split(".")[1].toLowerCase();
        
        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success: false,
                message: "File type not supported"
            });
        }
    
        const response = await uploadFileToCloudinary(file, "FileUploadApp", 30);

        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        })

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image successfully uploaded"
        });
    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Something went wrong"
        });
    }
}