import './ModalForm.css'
import { v4 as uuidv4 } from 'uuid'
import {useState} from "react"


const ModalForm=({CloseModal, setUsers})=>{

const getFormData=(form)=>{
const data= new FormData(form)
const newData={}
for(let [key,value] of data.entries()){
    newData [key]=value
}
   setUsers((prev)=>{
        return [...prev, {...newData, id:uuidv4()}]
        })
     CloseModal()
}

    return(
        <div className='modalForm'>
            <h2>New User</h2>
           <form onSubmit={(e)=>{
            e.preventDefault()
            getFormData(e.target)}}>
            <label>Name
                <input  type='text' placeholder='Enter your name'  id='name' name='name'/>
            </label>
             <label>Age
                <input  type='number' placeholder='Enter your age'  id='age' name='age'/>
            </label>
            <button>Add User</button>
           </form>
        </div>
    )
}
export default ModalForm

