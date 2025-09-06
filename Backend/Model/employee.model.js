const mongoose= require("mongoose");

const employeeSchema= mongoose.Schema({
    Name:{type:String,required:true},
    Age:{type:Number,required:true},
    Address:{type:String,required:true},
    Department:{type:String,required:true},
    Salary:{type:Number,required:true},
    Marriage:{type:String,required:true},
    image:{type:String,required:true}

})

const employeeModel= mongoose.model("employee",employeeSchema)

module.exports={employeeModel};