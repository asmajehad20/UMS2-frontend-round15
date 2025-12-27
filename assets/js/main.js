const getUsers = async()=>{
  try{
    const response = await axios.get(`https://ums12.runasp.net/api/users?limit=50`);
    
    console.log(response);
    return response.data;
  }catch(error){
    console.log(error);
    
    document.querySelector(".errorClass").classList.remove('d-none');
  }
  finally{
    document.querySelector(".loader").classList.add("d-none");
  }
    
} 

const displayUsers = async()=>{
  try{
    const result = await getUsers();
    
    const users = result.users.map((user)=>{
        return`
        <tr>
          <td>${user.name}</td>
          <td><img src='${user.imageUrl}'/></td>
          <td> 
            <button class='btn btn-outline-danger' onClick=deleteUser(${user.id})>Delete</Button>
            <a class='btn btn-outline-info' href='./details.html?userId=${user.id}'>Details</a>
          </td>
        </tr>
        `
    }).join(' ');

    document.querySelector(".usersData").innerHTML = users;
  }catch(error){
    console.log(error);
    
  }
    
}

const deleteUser = async(id)=>{
  try{
    // console.log(id);
    const response = await axios.delete(`https://ums12.runasp.net/api/users/${id}`);
   
    console.log(response);
  }catch(error){
    console.log(error);
    document.querySelector(".errorClass").classList.remove('d-none');
  }
    
}

displayUsers();