const express = require("express")
const { connectDatabase } = require("./db/dbconnect")
const Blog = require("./model/blogModel")

const app = express()

connectDatabase()
// frontend bata data bujaunu ko lagi
app.use(express.json())

// app.get("/",(req,res)=>{
//     res.json({
//         "name": "Nischay",
//         "age": 22,
//         "Address": "Dharan",
//         "Number": 9817318868
//     })
// })

// app.get("/",(req,res)=>{
//     res.json({
//         "message": "data fetch successfully",
//         "status": 200
//     })
// })

// blog ma insert logic install gardaixum
app.post("/blog",async(req,res)=>{
    // const title = req.body.title
    // const subTitle = req.body.subTitle
    // const description = req.body.description
    // console.log(title,subTitle,description)
    // or
    const {title,subTitle,description} = req.body

    await Blog.create({
        title:title,
        subTitle: subTitle,
        description: description
    })

    res.status(201).json({
        "message": "blog created successfully"
    })
})

// get api blog database bata fetch garera frontend ma show garna
app.get("/blog",async(req,res)=>{
    const blogs = await Blog.find()
    if(blogs.length==0){
        res.status(404).json({
            message:"Empty blogs"
        })
    }else{
        res.status(201).json({
            message:"blogs fetch successfully",
            blogs:blogs
        })
    }
})

// single page matrai nikalnu ko lagi
app.get("/blog/:id",async(req,res)=>{
    const id = req.params.id
    console.log(id)
    const blog = await Blog.findById(id)
    console.log(blog)

    if(blog){
        res.status(201).json({
            message:"blog fetch successfully",
            data: blog
        })
    }else{
        res.status(404).json({
            message: "no blog found"
        })
    }
})



// database ma data haru update garnu parna
app.patch("/blog/:id",async(req,res)=>{
    const id = req.params.id
    const title = req.body.title
    const subTitle = req.body.subTitle
    const description = req.body.description

    await Blog.findByIdAndUpdate(id,{
        title: title,
        subTitle: subTitle,
        description: description
    })
    res.status(200).json({
        message: "Blog updated successfully"
    })
})

// blog lai delete garnu database bata
app.delete("/blog/:id",async(req,res)=>{
    const id = req.params.id
    await Blog.findByIdAndDelete(id)
    res.status(200).json({
        "message":"data deleted successfully"
    })
})
app.listen(3000,(req,res)=>{
    console.log("Server is running")
})