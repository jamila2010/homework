import Navbar from './Navbar'
import './App.css';
import { useState } from 'react';
import ModalForm from './ModalForm'
import Modal from './Modal'

function App() {
const [newUser, setUser]=useState(false)

  const [name, setName]= useState("UserName")
const [users, setUsers]=useState([])
  console.log(name);
  
  
const changeName =()=>{
  
  if(name=="George" ){
    setName("John")
  }else if(name=="John"){
    setName("Emily")
  }else if(name=="Emily"){
    setName("Amelia")
  }else{
    setName("George")
  }
}
const Delete=(id)=>{
const filtered=users.filter((user)=>{
  return user.id!==id
})
setUsers(filtered)

}
const AddUser=()=>{
if(  setUser(true)){
    setUser(false)
}else{
    setUser(true)
}
}
const CloseModal=()=>{
  setUser(false)
}

  return (
    <div className="App">

    <Navbar AddUser={AddUser} />
    <h1>name:{name}</h1>
    <button onClick={changeName}> Change Name</button>
    {users.map((user)=>{
      return(
        <div className='card' key={user.id}>
          <h2 className='name'>Name:{user.name}</h2>
          <p>Age:{user.age}</p>
          <button onClick={()=>{
          Delete(user.id)
          }}>Delete</button>
          
        </div>
      )
    })
    }
    { newUser&&   (<Modal CloseModal={CloseModal}>
        <ModalForm CloseModal={CloseModal} setUsers={setUsers}/>
    </Modal>)}
    </div>
  );
}

export default App;
