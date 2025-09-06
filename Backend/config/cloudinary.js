const cloudinary = require("cloudinary").v2

const connectCloudinary = async()=>{
    cloudinary.config({
        cloud_name:"dctoimrxm",
        api_key:"456159716155271",
        api_secret:"WYXM0bgToCqalhXNrcizQqTuLs0"
    })
}

module.exports={connectCloudinary,cloudinary};