import { useState } from "react"
import add from './assets/add.png'
import deleteIcon from './assets/delete.png'
export const TodoApp = () => {
  const [input, setInput] = useState("")
  const [array, setArray] = useState([])

  function handleText(event){
    setInput(event.target.value)
  }

  function handleTask(){
    if(input.trim === " "){
      return
    }else{
      setArray([...array, input])
      setInput(" ")
    }
  }

  function handleDelete(index){
    const removedArray = array.filter((task,i)=> i !== index)
    setArray(removedArray)
  }

  return (
    <div className="mainContainer">
      <h1>Todo-App</h1>
      <div className="inputContainer">
        <input type="text" placeholder="Enter task" style={{width:"300px", height:"30px", padding:"10px",border:"solid lightgray", borderRadius:"5px", fontSize:"20px",fontWeight:"bold"}} value={input} onChange={handleText}/>

        <div className="addSide">
          <button onClick={handleTask} style={{height:"53px", border:"none",padding:"15px", backgroundColor:"#1E90FF", borderRadius:"5px", color:"white",fontSize:"18px", fontWeight:"bold"}}>Add Task </button>
        </div>
      </div>
      
      <div>
        {
          array.map((task,index)=>{
            return(
              <ul key={index}>
                <div><li className="lists">{task}</li></div>
                <div>
                  <button onClick={()=>{handleDelete(index)}} className="DeleteBtn">
                    <img src={deleteIcon} alt="" />
                  </button>
                </div>
              </ul>
            )
          })
        }
      </div>
    </div>
  )
}