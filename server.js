const express = require('express');
const mongoose = require('mongoose');
const app = express()
const port = 3000;
const cors = require('cors')
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/mern-app')
.then(()=>{
    console.log("DB connected");
})
.catch(err=>console.log(err.message))

const userSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
});

const todoModel = mongoose.model("Todo",userSchema);



app.post('/todos',async (req,res)=>{
    const {title,description} =req.body;

    try{
        const newTodo = new todoModel({title,description});
        await newTodo.save();
        return res.status(201).json(newTodo);
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({message:error.message});
    }
})

app.get('/todos',async (req,res)=>{
    
    try{
        const todos = await todoModel.find();
        return res.json(todos);
    }
    catch(error){
        console.log(error.message);
    }

})

app.put('/todos/:id',async (req,res)=>{

    try{
        const {title,description} = req.body;
        const id = req.params.id;
        const updatedTodo = await todoModel.findByIdAndUpdate(
            id,
            {
                title,description
            },
            {new:true}
        )
        console.log(updatedTodo);
        if(!updatedTodo){
            return res.status(404).json({message:"todo not found"})
        }
        return res.json(updatedTodo);
    }
    catch(error){
        console.log(error.essage);
        return res.status(500).json({message:error.message});
    }

    
})

app.delete('/todos/:id',async (req,res)=>{

    try{
        const id = req.params.id;
        const deletedData = await todoModel.findByIdAndDelete(id);
        console.log(deletedData);
        if(!deletedData){
             res.status(404).json({message:"No data found for the given id"})
        }
         res.json({message:"Successfully deleted the below data",deletedData});
    }
    catch(error){
        console.log(error.essage);
         res.status(500).json({message:error.message});
    }

})


app.listen(port,()=>console.log('Serever listening to port '+port));