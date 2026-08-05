import dotenv from "dotenv"
dotenv.config()


import mongoose from "mongoose"


mongoose
.connect(process.env.MONGO_URL as string, {})
.then((data)=>{
    console.log('mongo server connected')
    const PORT = process.env.PORT ?? 3006
    
})
.catch((err) => console.log('mongo server unconnected'))