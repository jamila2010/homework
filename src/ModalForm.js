import './ModalForm.css'
import { v4 as uuidv4 } from 'uuid'
import {useState} from "react"
import {useRef} from "react"

const ModalForm=({CloseModal, setUsers})=>{
   const name=useRef()
   const age=useRef()

    const getUserData=(e)=>{
        e.preventDefault()
        const user={
            name:name.current.value,
            age:age.current.value,
            id:uuidv4(),
        }
        setUsers((prev)=>{
        return [...prev, user]
        
        })
      
        CloseModal()
    }
    return(
        <div className='modalForm'>
            <h2>New User</h2>
           <form onSubmit={getUserData}>
            <label>Name
                <input ref={name} type='text' placeholder='Enter your name'  id='name' name='name'/>
            </label>
             <label>Age
                <input ref={age} type='number' placeholder='Enter your age'  id='age' name='age'/>
            </label>
            <button>Add User</button>
           </form>
        </div>
    )
}
export default ModalForm

