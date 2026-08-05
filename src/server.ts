import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose"
import app from "./app"





mongoose
.connect(process.env.MONGO_URL as string, {})
.then((data)=>{
    console.log('mongo server connected')
    const PORT = process.env.PORT ?? 3006
    app.listen(PORT, function(){
        console.log('server successfully running', PORT)
        console.info(`Admin project on http://localhost:${PORT}/admin \n` )
        console.log(mongoose.connection.db?.databaseName);
    })
    
})
.catch((err) => console.log('mongo server unconnected'))