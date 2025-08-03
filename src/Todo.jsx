import React, { useEffect } from 'react'
import { useState } from 'react'

function Todo() {

    const [title,setTitle]=useState("");
    const [description,setDescription] =useState("")
    const [todos,setTodos] = useState([]);
    const [error,setError] = useState("")
    const [message,setMessage] =useState("")
    const [editId,setEditId] = useState(-1)
    const [editTitle,setEditTitle] = useState("");
    const [editDescription,setEditDescription]=useState("");

    const apiUrl = "http://localhost:3000";

    
    const handleSubmit =()=>{

        if(title.trim()!=='' && description.trim()!==''){

            fetch(apiUrl+"/todos",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({title,description})
            })
            .then(async (res)=>{
                const data = await res.json()
                if(res.ok){
                    setTodos([...todos,{title,description}])
                    setMessage("Item added successfully")
                    setTitle("")
                    setDescription("")
                    setTimeout(()=>{
                    setMessage("")
                    },3000)
                }
                console.log(data);
            })
            .catch(err=>{
                setError(err.message)
                 setTimeout(()=>{
                        setError("")
                    },3000)
            })

        }

    }

    useEffect(()=>{
        getItems()
    },[editTitle,editDescription])

    const getItems = ()=>{
        fetch(apiUrl+"/todos")
        .then(res=>{
            return res.json()
        })
        .then(data=>{
            setTodos(data);
        })
    }

    const handleEdit = (item)=>{
        setEditTitle(item.title)
        setEditDescription(item.description)
        setEditId(item._id)
    }

    const handleUpdate = async ()=>{
        setError("")

          if(editTitle.trim()!=='' && editDescription.trim()!==''){
            fetch(apiUrl+"/todos/"+editId,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({title:editTitle,description:editDescription})
            })
            .then(async (res)=>{
                const data = await res.json()
                if(res.ok){
                    
                    const updatedTodos = todos.map((item)=>{
                        if(item._id==editId){
                            item.title=editTitle;
                            item.description=editDescription;
                        }
                        return item;
                    })
                    setTodos(updatedTodos);
                    setEditTitle("")
                    setEditDescription("")
                    setMessage("Item updated successfully")
                    setTimeout(()=>{
                        setMessage("")
                    },3000)
                    setEditId(-1)
                }
                console.log(data);
            })
            .catch(err=>{
                setError(err.message)
                 setTimeout(()=>{
                        setError("")
                    },3000)
            })

        }

    }

    const handleEditCancel= ()=>{
        setEditId(-1)
    }

    const handleDelete = (id)=>{

        if(confirm('Are you sure you want to delete ?')){
            fetch(apiUrl+"/todos/"+id,{
            method:"DELETE"
        })
        .then(()=>{
            const remainingTodos = todos.filter((item)=> item._id!=id)
            setTodos(remainingTodos);
        })
        }

        

    }


  return (
    <>
    <div className="row p-3 bg-success text-light">
        <h1>Todo List project with MERN Stack</h1>
    </div>
    <div className="row">
        <h3>Add Item</h3>
       {message && <p className="text-success">{message}</p>}
        <div className="form-group d-flex gap-2">
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="title" className="form-control"type="text"/>
            
            <input value={description} onChange={(e)=>setDescription(e.target.value)}placeholder="description"className="form-control"type="text" />

            <button className="form-control btn btn-dark ] w-25" onClick={handleSubmit}>Submit</button>
            {error && <p className="text-danger">{error}</p>}
        </div>
    </div>

    
    <div className="row mt-3">
        <h3>Tasks</h3>
        <ul className="list-group">

            {
                todos.map((item)=>{


                    return<>
                    
                        <li className="list-group-item d-flex align-items-center bg-info my-2 ">

                <div className="d-flex flex-column">
                    {
                        editId===-1 || editId!==item._id?
                        <>
                        <span className="fs-4 fw-bold">{item.title}</span>
                        <span className="fs-5">{item.description}</span>
                        </>
                        :
                        <>
        <div className="form-group d-flex gap-2">
            <input value={editTitle} onChange={e=>setEditTitle(e.target.value)} placeholder="title" className="form-control"type="text"/>
            
            <input value={editDescription} onChange={(e)=>setEditDescription(e.target.value)}placeholder="description"className="form-control"type="text" />

        </div>
                        </>
                    }
                </div>

                <div className="ms-auto d-flex">
                    {
                        editId===-1 || editId!==item._id?
                        <>
                    <button className="btn btn-warning mx-2" onClick={()=>handleEdit(item)}>Edit</button>
                    <button className="btn btn-danger mx-2" onClick={()=>handleDelete(item._id)}>Delete</button>
                        </>
                        :
                        <>
                    <button className="btn btn-warning mx-2" onClick={()=>handleUpdate(item)}>Update</button>
                    <button className="btn btn-danger mx-2" onClick={()=>handleEditCancel()}>Cancel</button>
                        </>

                    }
                    
                </div>
                
            </li>
                    
                    </>

                })
            }

            
        </ul>
    </div>


    </>
  )
}

export default Todo