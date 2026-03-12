/*import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

const [students,setStudents] = useState([]);
const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [age,setAge] = useState("");
const [editId,setEditId] = useState(null);
const [loading,setLoading] = useState(true);

useEffect(()=>{
setTimeout(()=>{
setStudents([
{id:1,name:"Rahul",email:"rahul@gmail.com",age:20},
{id:2,name:"Priya",email:"priya@gmail.com",age:21}
])
setLoading(false)
},1000)
},[])

const handleSubmit=()=>{

if(!name || !email || !age){
alert("All fields required")
return
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
alert("Invalid email")
return
}

if(editId){

setStudents(
students.map((s)=>
s.id===editId ? {id:editId,name,email,age}:s
)
)

setEditId(null)

}else{

const newStudent={
id:Date.now(),
name,
email,
age
}

setStudents([...students,newStudent])

}

setName("")
setEmail("")
setAge("")
}

const editStudent=(student)=>{

setName(student.name)
setEmail(student.email)
setAge(student.age)
setEditId(student.id)

}

const deleteStudent=(id)=>{

if(window.confirm("Delete student?")){
setStudents(students.filter((s)=>s.id!==id))
}


const downloadExcel = () => {

const worksheet = XLSX.utils.json_to_sheet(students);
const workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

const excelBuffer = XLSX.write(workbook,{
bookType:"xlsx",
type:"array"
});

const data = new Blob([excelBuffer],{
type:"application/octet-stream"
});

saveAs(data,"students.xlsx");

};

if(loading){
return <h2>Loading Students...</h2>
}

return(

<div style={{padding:"20px"}}>

<h2>Students Table</h2>

<button onClick={downloadExcel}>
Download Excel
</button>

<br/><br/>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<button onClick={handleSubmit}>
{editId ? "Update Student":"Add Student"}
</button>

<br/><br/>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Age</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{students.map((s)=>(
<tr key={s.id}>

<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.age}</td>

<td>

<button onClick={()=>editStudent(s)}>
Edit
</button>

<button onClick={()=>deleteStudent(s.id)}>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

)
}

export default App;
*/
import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

const [students,setStudents] = useState([]);
const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [age,setAge] = useState("");
const [editId,setEditId] = useState(null);
const [loading,setLoading] = useState(true);

useEffect(()=>{
setTimeout(()=>{
setStudents([
{id:1,name:"Rahul",email:"rahul@gmail.com",age:20},
{id:2,name:"Priya",email:"priya@gmail.com",age:21}
])
setLoading(false)
},1000)
},[])

const handleSubmit=()=>{

if(!name || !email || !age){
alert("All fields required")
return
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
alert("Invalid email")
return
}

if(editId){

setStudents(
students.map((s)=>
s.id===editId ? {id:editId,name,email,age}:s
)
)

setEditId(null)

}else{

const newStudent={
id:Date.now(),
name,
email,
age
}

setStudents([...students,newStudent])

}

setName("")
setEmail("")
setAge("")
}

const editStudent=(student)=>{

setName(student.name)
setEmail(student.email)
setAge(student.age)
setEditId(student.id)

}

const deleteStudent=(id)=>{

if(window.confirm("Delete student?")){
setStudents(students.filter((s)=>s.id!==id))
}

}

const downloadExcel = () => {

const worksheet = XLSX.utils.json_to_sheet(students);
const workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

const excelBuffer = XLSX.write(workbook,{
bookType:"xlsx",
type:"array"
});

const data = new Blob([excelBuffer],{
type:"application/octet-stream"
});

saveAs(data,"students.xlsx");

};

if(loading){
return <h2>Loading Students...</h2>
}

return(

<div style={{padding:"20px"}}>

<h2>Students Table</h2>

<button onClick={downloadExcel}>
Download Excel
</button>

<br/><br/>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<button onClick={handleSubmit}>
{editId ? "Update Student":"Add Student"}
</button>

<br/><br/>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Age</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{students.map((s)=>(
<tr key={s.id}>

<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.age}</td>

<td>

<button onClick={()=>editStudent(s)}>
Edit
</button>

<button onClick={()=>deleteStudent(s.id)}>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

)
}

export default App;