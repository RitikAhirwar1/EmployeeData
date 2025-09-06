

const { employeeModel } = require("../Model/employee.model");

const cloudinary = require("cloudinary").v2


const addEmployee= async(req,res)=>{
   try {
       const {Name,Age,Address,Department,Salary,Marriage}= req.body;

       const localPath= req.file.path
       const result = await cloudinary.uploader.upload(localPath,{ folder: "employees"})
    const payload= {
        Name,
        Age,
        Address,
        Department,
        Salary,
        Marriage,
        image:result.secure_url
    }
       

        const data= new employeeModel(payload);
        await data.save();
        console.log(Name,Age,Address,Department,Salary,Marriage)
        console.log(result.secure_url)
        res.send({success:true,msg:"Prouct added"})
    } catch (error) {
        console.log(error)
        res.send(error)
        res.send(error.message)
        
    }
}

const removeEmployee= async(req,res)=>{
     try {
        const _id = req.body
        await employeeModel.findByIdAndDelete(_id)
        res.send({success:true,msg:"data deleted successfully.."})
    } catch (error) {
          console.log(error)
        res.send(error)
        res.send(error.message)
    }
}

const listEmployee=async(req,res)=>{
     try {
        const data= await employeeModel.find({})
        // const newdata =JSON.parse(data)
        res.send({success:true,Employeedata:data})
    } catch (error) {
         console.log(error)
        res.send(error)
        res.send(error.message)
    }
}

module.exports ={addEmployee,listEmployee,removeEmployee}