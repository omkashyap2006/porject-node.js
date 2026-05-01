const express = require('express');
const app = express();

const BookStore =[]
app.post("/books",(req,res)=>{
    console.log(req.body);
    BookStore.push(req.body);
    res.status(201).json({
        book : BookStore,
        message:"book added successfully"
    })
    
})

app.get("/getbooks",(req,res)=>{
    res.status(200).json({
        book : BookStore,
    })
})

app.patch("/books/:id",(req,res)=>{
    const idx = res.params.id
    const discription = req.body.description
    BookStore[idx].description = discription
    res.status(200).json({
        book : BookStore,
        message:"book updated successfully"
    })
})


app.delete("/books/:idx",(req,res)=>{
    const idx = res.params.idx
    delete BookStore[idx]
    res.status(200).json({
        message:"book deleted successfully"
})
})

module.exports = app;