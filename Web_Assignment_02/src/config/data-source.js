import "reflect-metadata"
import { DataSource } from "typeorm";
import dotenv from "dotenv"
import User from "../entities/User.js";

dotenv.config()
const AppDataSource=new DataSource({
    
    type:"postgres",
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    username:process.env.DB_USERNAME,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,

    entities:[User],

    synchronize:true


});
export default AppDataSource