const mongoose = require("mongoose")

exports.connectDatabase = async()=>{

    await mongoose.connect("mongodb+srv://shresthanischay84_db_user:Ho5lo8yMSxvl3wmH@cluster0.xpyb45e.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")

    console.log("database connect successfully")
}