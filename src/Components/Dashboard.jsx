import { useState } from "react";
import axios from "axios";
function Dashboard(){


const [users,setUsers]=useState([]);
const user  = JSON.parse(localStorage.getItem("student"))
  async  function getAllUsers(){
     const response=  await axios.get(`http://localhost:8080/get`)
     setUsers(response.data)
    }
   async function deleteUsera(id){
       window.confirm("Are you Sure You Want To Delete?")
     const response=  await axios.delete(`http://localhost:8080/delete/${id}`);
       alert("User DeleTed Successfully")
       getAllUsers();
   }
    async  function updateUser(user){
         const updatedName=prompt("Enter Your Updated UserName",user.name);
         const updatedemail=prompt("Enter Your Updated Email",user.email);


         const udpatedNewUserDetails={
            name:updatedName,
            email:updatedemail
         }

      const response=   await axios.put(`http://localhost:8080/update/${user.id}`,udpatedNewUserDetails)
    alert("User Updated Success")
    getAllUsers();
   }
    return (
      <>
         <h1>WELCOME {user.email} </h1>

         <button onClick={getAllUsers} className="updateB">GetUsers</button>

         <table>
              <thead>

                   <tr>
                      <th>ID</th>
                      <th>UserName</th>
                      <th>Email</th>
                   </tr>
              </thead>
              <tbody>
                 {users.map((user)=>(
                    <tr>
                         <td>{user.id}</td>
                         <td>{user.name}</td>
                         <td>{user.email}</td>
                         <td><button className="updateB" onClick={()=>updateUser(user)} >Update</button></td>
                         <td><button className="deleteB" onClick={()=>deleteUsera(user.id)}>Delete</button></td>
                    </tr>
                 ))}
              </tbody>
         </table>
      
      </>
    )
}
export default Dashboard