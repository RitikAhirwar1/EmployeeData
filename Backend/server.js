const express = require("express");
const { connection } = require("./config/db");
const cors = require("cors")
const { connectCloudinary, cloudinary } = require("./config/cloudinary");

const { employeeRoute } = require("./Routes/employ.route");
const port =4040;
const app= express();

//Middlewares
app.use(express.json());
app.use(cors());

//api config
connectCloudinary()

app.get("/",(req,res)=>{
    res.send("Home page")
})

//Routes
app.use("/employee",employeeRoute)

app.listen(port,async()=>{
    try {
        await connection
        console.log("Connected to  DB")
        console.log(`server is running on port:- ${port}`)
    } catch (error) {
        
    }
})