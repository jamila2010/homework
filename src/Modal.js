import './Modal.css'
const Modal=({children, CloseModal})=>{
    return(
      
        <div onClick={CloseModal} className="background-gradient" >  
        <div onClick={(e)=>{
            e.stopPropagation()
        }} className="modal">
            {children}
        </div>
        </div>
    )
}
export default Modal