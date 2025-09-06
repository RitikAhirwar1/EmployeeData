const express= require("express");
const upload = require("../Middleware/multer");
const { addEmployee, removeEmployee, listEmployee } = require("../Controller/employeeController");

const employeeRoute= express.Router();


employeeRoute.post("/add",upload.single("image"), addEmployee)
employeeRoute.get("/read", listEmployee)
employeeRoute.delete("/remove",removeEmployee)

module.exports={employeeRoute}