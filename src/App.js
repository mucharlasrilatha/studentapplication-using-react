import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
let istudents=[{name:"cvr",rollno:"h9",grade:5},
  {name:"cvr123",rollno:"h8",grade:8},
  {name:"VJIT",rollno:"h5",grade:6}
]

function App() {
  let [students,setStudents]=useState(istudents)
  let [editIndex,setEditIndex]=useState(null)
  let [search,setSearch]=useState("")
  let [ascending,setAscending]=useState(true)
  let [formData,setFormData]=useState({name:" ", rollno:"", grade:""})

  
  const handleDelete=(i)=>
  {
    const updatedStudents=students.filter((s,index)=>index!==i)
    setStudents(updatedStudents)
  }
  const handleSort=()=>
  {
    const sorted=filteredStudents.sort((a,b)=>a.name.localCompare(b.name))
  }

  const handleChange=(e)=>
  {
    setFormData({...formData,[e.target.name]:e.target.value})
  }
  const handleAdd=()=>
  {
   setStudents([...students,formData])
   setFormData({name:"",rollno:"",grade:""})
  }
  const handleEdit=(i)=>
  {
    setEditIndex(i)
    setFormData(students[i])

  }
  const handleUpdate=()=>
  {
    const updateStudents=students.map((s,i)=>i==editIndex?formData:s)
    setStudents(updateStudents)
    setEditIndex(null)
    setFormData({name:"",rollno:"",grade:""})

  }
  const filteredStudents=students.filter((s)=>s.name.toLowerCase().includes(search.toLowerCase()))
const sortedStudents=[...filteredStudents].sort((a,b)=>ascending ? a.name.localeCompare(b.name)
    : b.name.localeCompare(a.name)
);
  return (
    <div className="App">
      <input className="form-control"name="search" placeholder="type to search" onChange={(e)=>setSearch(e.target.value)}></input>
      <div className="form">
        <h2>{editIndex==null?
         "Add student":"edit student"}</h2>
        <input className="form-control m-2" name="name"  value={formData.name} onChange={handleChange}></input>
        <input className="form-control m-2" name="rollno"  value={formData.rollno} onChange={handleChange}></input>
        <input className="form-control m-2" name="grade"  value={formData.grade} onChange={handleChange}></input>
       {editIndex==null? <button className='btn btn-primary m-2'  onClick={()=>handleAdd()}>Add student</button>
               : <button className='btn btn-primary m-2'  onClick={()=>handleUpdate()}>Update student</button>}

        </div>
        <h2>Student List</h2>

      
     <table className="table table-bordered">
      <thead>
        <th style={{cursor:"pointer"}} onClick={()=>setAscending(!ascending)} >name <i className={ascending ? "bi bi-arrow-up" : "bi bi-arrow-down"}></i></th>
        <th>rollno</th>
        <th>grade</th>

        <th>action</th>
        
      </thead>
      <tbody>
        
        {sortedStudents.map((s,index)=>
        <tr>
          <td>{s.name}</td>
          <td>{s.rollno}</td>
          <td>{s.grade}</td>
          
       
        <td><button className='btn btn-primary m-2' onClick={()=>handleEdit(index)}>Edit</button>
         <button className='btn btn-secondary' onClick={()=>handleDelete(index)}>delete</button></td>
      
 </tr>)}
      </tbody>
      </table>
    </div>
  );
} 

export default App;

