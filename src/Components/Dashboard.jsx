import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
function Dashboard(){


const [users,setUsers]=useState([]);
const [page,setPage] = useState(0);
const [totalPages, setTotalPages] = useState(0);
const [isLoaded, setIsLoaded] = useState(false);
const [search, setSearch] = useState("");
const student = JSON.parse(localStorage.getItem("student"));



  async  function getAllUsers(){
     const response=  await axios.get(`http://localhost:8080/get?page=${page}&size=1`)
     setUsers(response.data.content)
     setTotalPages(response.data.totalPages);   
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
   async function searchUser() {
    const response = await axios.get(
        `http://localhost:8080/search?name=${search}`
    );
    setUsers(response.data);
}

   function prePage() {
    if (page > 0) {
        const newPage = page - 1;
        setPage(newPage);
        
    }
}
function nextPage() {
    if (page < totalPages - 1) {
        const newPage = page + 1;
        setPage(newPage);
        
    }
}
useEffect(() => { 
   if(isLoaded)
      getAllUsers();
}, [page]);
    return (
      <>
         <h1>WELCOME {student || "Student"} </h1>
         <button onClick={()=>{
            setIsLoaded(true);
            getAllUsers();
         }} className="updateB">GetUsers</button>
         <input type="text"  className="input" placeholder="Search Username " value={search} onChange={(e) => setSearch(e.target.value)}/>
         <button className="search">search</button>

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
                    <tr key={user.id}>
                         <td>{user.id}</td>
                         <td>{user.name}</td>
                         <td>{user.email}</td>
                         <td><button className="updateB" onClick={()=>updateUser(user)} >Update</button></td>
                         <td><button className="deleteB" onClick={()=>deleteUsera(user.id)}>Delete</button></td>
                    </tr>
                 ))}
              </tbody>
         </table>
         <button onClick={prePage} className="pre">Pre-</button>
         <span>Page {page } of {totalPages}</span>
         <button onClick={nextPage} className="next">Next+</button>
      
      </>
    )
}
export default Dashboard