import './ModalForm.css'
import { v4 as uuidv4 } from 'uuid'
import {useState} from "react"
const ModalForm=({CloseModal, setUsers})=>{
    const [name, setName]=useState("")
    const [age, setAge]=useState("")

    const getUserData=(e)=>{
        e.preventDefault()
        const user={
            name,
            age,
            id:uuidv4(),
        }
        setUsers((prev)=>{
        return [...prev, user]
        
        })
        setName("")
        setAge("")
        CloseModal()
    }
    return(
        <div className='modalForm'>
            <h2>New User</h2>
           <form onSubmit={getUserData}>
            <label>Name
                <input onChange={(e)=>{setName(e.target.value)}} type='text' placeholder='Enter your name'  id='name' name='name'/>
            </label>
             <label>Age
                <input onChange={(e)=>{setAge(e.target.value)}} type='number' placeholder='Enter your age'  id='age' name='age'/>
            </label>
            <button>Add User</button>
           </form>
        </div>
    )
}
export default ModalForm

