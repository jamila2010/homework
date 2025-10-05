import './Navbar.css'
const Navbar=({AddUser})=>{
    return(
        <div className='navbar'>
            <h1>Navbar</h1>
           <div className='navbar'>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Product</li>
                <button className='addUser' onClick={()=>{
                    AddUser()
                }}>Add User</button>
            </ul>
           </div>
        </div>
    )
}
export default Navbar 