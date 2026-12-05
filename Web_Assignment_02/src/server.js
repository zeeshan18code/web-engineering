import dotenv from "dotenv"
import app from "./app.js"
import AppDataSource from "./config/data-source.js"

dotenv.config()

AppDataSource.initialize()
    .then(()=>{
        console.log("database connected successfully")
        app.listen(3000,()=>{
            console.log("server is running on port 3000");
        });
    })
    .catch((error)=>{
        console.error("Database connection failed ",error)
    });