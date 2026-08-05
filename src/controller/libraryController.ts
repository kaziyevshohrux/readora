import { Request, Response } from "express"
import { T } from "../libs/types/common"

const libraryController : T= {}

libraryController.goHome=( req: Request, res: Response)=>{
    try{
        res.send("home")
    }
    catch(error){
        console.log("ERROR: home page")
        //res.redirect("admin/")
    }
}

libraryController.getLogin=(req: Request, res:Response)=>{
    try{
        res.send("login")
        console.log("login page")
    }
    catch(error){
        console.log("ERROT: getLogin page")
        //res.redirect("admin/")
    }
}

libraryController.processLogin=(req: Request, res:Response)=>{
    try{
        res.send("DONE")
        console.log("processLogin")
    }
    catch(error){
        console.log("ERROT: processLogin")
        //res.redirect("admin/")
    }
}




libraryController.getSignup= (req: Request, res:Response)=>{
    try{
        res.send("signup")
        console.log("signup Page")
    }
    catch(error){
        console.log("ERROT: getLogin page")
       // res.redirect("admin/")
    }
}


libraryController.processSignup=  (req: Request, res:Response)=> {
    try{
        console.log("processSignup")
        res.send("DONE")
    }
    catch(error){
        console.log("ERROR: processSignup")}

}



export default libraryController