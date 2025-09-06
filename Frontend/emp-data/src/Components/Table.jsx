import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Table = () => {

    const [data,setData]= useState([])
  const handleData=async ()=>{
    try {
        
        const response = await axios.get("http://localhost:4040/employee/read")
        if(response.data.success){
            // console.log(response.data.Employeedata)
            setData(response.data.Employeedata)
        }else{
            console.log(response.data.msg)
        }
    } catch (error) {
        
    }
  }
  useEffect(()=>{
handleData();
  },[])

  const handleDelete =async(id)=>{
    const _id = id
    console.log(_id)
    try {
        const response = await axios.delete("http://localhost:4040/employee/remove",_id)
        console.log(response)
        setData((prev) => prev.filter((emp) => emp._id !== id))

    } catch (error) {
        
    }

  }
  return (
    <div>
        <h1>Employee Data</h1>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Address</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Married</th>
                    <th>Photo</th>
                    <th>Remove</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((items)=>(
                        <tr key={items._id}>
                            <td>{items.Name}</td>
                            <td>{items.Age}</td>
                            <td>{items.Address}</td>
                            <td>{items.Department}</td>
                            <td>{items.Salary}</td>
                            <td>{items.Marriage}</td>
                            <td><button onClick={()=>{handleDelete(items._id)}}>Delete</button></td>

                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

export default Table