import { Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { LoginInput, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"

const libraryController : T= {}
const memberService = new MemberService()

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

libraryController.getSignup= (req: Request, res:Response)=>{
    try{
        res.send("signup")
        console.log("signup Page")
    }
    catch(error){
        console.log("ERROT: getLogin page", error)
       // res.redirect("admin/")
    }
}



libraryController.processLogin= async(req: Request, res:Response)=>{
    try{
        const input : LoginInput = req.body
        const result = await memberService.processLogin(input)
        res.send(result)
    }
    catch(error){
        console.log("ERROT: processLogin" , error)
        //res.redirect("admin/")
    }
}

libraryController.processSignup= async (req: Request, res:Response)=> {
    try{
        console.log("processSignup")

        const newMember : MemberInput = req.body
        newMember.memberType = MemberType.LIBRARY

        const result = await memberService.processSignup(newMember)
        
       res.send(result)
    }
    catch(error){
        console.log("ERROR: processSignup" , error)}

}




libraryController.logout = async (req: Request, res:Response)=> {
    try{
       // const 
    }
    catch(error){
        console.log("ERROR: logout", error)

    }
}



export default libraryController