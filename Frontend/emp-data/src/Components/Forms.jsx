// import axios from 'axios'
// import React from 'react'
// import { useState } from 'react'

// const Forms = () => {

//     const [name,setName]=useState("")
//     const [age,setAge]=useState("")
//     const [address,setAddress]=useState("")
//     const [department,setDepartment]=useState("department")
//     const [salary,setSalary] = useState("")
//     const [married,setMarried] = useState(false)
//     const [image,setImage]= useState(false);
    
//     const onSubmitHandler= async(e)=>{
//         e.preventDefault();
//         try {

//             const formData= new FormData()

//             formData.append("Name",name)
//             formData.append("Age",age)
//             formData.append("Address",address)
//             formData.append("Department",department)
//             formData.append("Salary",salary)
//             formData.append("Marriage",married)
            

//            image && formData.append("image",image)
//            console.log(Array.from(formData.entries()))

//            const response= await axios.post("http://localhost:4040/employee/add",formData,)
//            if(response.data.success){
//             setName('')
//             setAge('')
//             setAddress('')
//             setDepartment('')
//             setSalary('')
//             setMarried(false)
//             setImage(false)
//             console.log(response.data.msg)

//            }
// else{
//     console.log(response.data.msg)
// }
//         } catch (error) {
//              console.log(error)
//         }

//     }
  
//   return (
//     <div>
//         <h1>Fill This Form</h1>
//        <div>
//          <form action="" onSubmit={onSubmitHandler} >
//             <label htmlFor="">Enter Name</label>
//             <input type="text" placeholder='Enter your name' className='' value={name} onChange={(e)=>setName(e.target.value)} />
//             <br />
//             <label htmlFor="">Age</label>
//             <input type="number" placeholder='Enter your Age' className='' value={age} onChange={(e)=>setAge(e.target.value)} />
//              <br />
//             <label htmlFor="">Address</label>
//             <input type="text" placeholder='Enter your Address' className='' value={address} onChange={(e)=>setAddress(e.target.value)} />
//              <br />
//             <select name="" id="" value={department} onChange={(e)=>setDepartment(e.target.value)}>
//                 <option value="CSE">CSE</option>
//                 <option value="MI">MI</option>
//                 <option value="IT">IT</option>
//                 <option value="Civil">Civil</option>
//             </select>
//              <br />
//             <label htmlFor="">Salary</label>
//             <input type="number" name="" id="" placeholder='Enter your salary' value={salary} onChange={(e)=>setSalary(e.target.value)} />
//              <br />
//             <label htmlFor="">
//                 <input type="checkbox" value={married} onChange={()=>setMarried(prev=>!prev)}  />
//                 Married</label>
//              <br />
//            <label htmlFor="image">
//                         <img className='w-20' src={!image ?  <div></div> : <div>PAPA</div>} alt="" />
//                         <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" />
//                     </label>
//  <br />
//             <button type='submit'>Submit</button>
//         </form>

//        </div>
//     </div>
//   )
// }

// export default Forms


// From Here Same code with Tailwind css 

import axios from "axios";
import React, { useState } from "react";

const Forms = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [department, setDepartment] = useState("CSE");
  const [salary, setSalary] = useState("");
  const [married, setMarried] = useState(false);
  const [image, setImage] = useState(null);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      formData.append("Name", name);
      formData.append("Age", age);
      formData.append("Address", address);
      formData.append("Department", department);
      formData.append("Salary", salary);
      formData.append("Marriage", married ? "yes" : "no");
      if (image) formData.append("image", image); // ✅ match backend

      console.log(Array.from(formData.entries()));

      const response = await axios.post(
        "http://localhost:4040/employee/add",
        formData
      );

      if (response.data.success) {
        setName("");
        setAge("");
        setAddress("");
        setDepartment("CSE");
        setSalary("");
        setMarried(false);
        setImage(null);
        console.log(response.data.msg);
      } else {
        console.log(response.data.msg);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Fill This Form
        </h1>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mt-1 focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Age
          </label>
          <input
           required
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mt-1 focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Address
          </label>
          <input
           required
            type="text"
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mt-1 focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Department
          </label>
          <select
           required
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mt-1 focus:ring focus:ring-blue-300"
          >
            <option value="CSE">CSE</option>
            <option value="MI">MI</option>
            <option value="IT">IT</option>
            <option value="Civil">Civil</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Salary
          </label>
          <input
           required
            type="number"
            placeholder="Enter your salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg mt-1 focus:ring focus:ring-blue-300"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input

            type="checkbox"
            checked={married}
            onChange={() => setMarried((prev) => !prev)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded"
          />
          <span className="text-gray-700">Married</span>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Upload Photo
          </label>
          <input
           required
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full text-gray-600 mt-1"
          />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="w-24 h-24 object-cover rounded-lg mt-2 border"
            />
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Forms;
