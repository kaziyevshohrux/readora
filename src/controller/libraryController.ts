import { Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"
import session from "express-session"
import { Message } from "../libs/Errors"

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



libraryController.processLogin= async(req: AdminRequest, res:Response)=>{
    try{
        const input : LoginInput = req.body
        const result = await memberService.processLogin(input)
        req.session.member = result ;
        req.session.save(function(){
        res.redirect("/admin/product/all")
    })
}catch(error) {
        console.log('error processed login:', error)
         const massage = error instanceof Error ? error.message : Message.SOMETHING_WENT_WRONG
        res.send(`<script>alert("${massage}"); window.location.replace("/admin/login")</script>`)
    }}


libraryController.processSignup= async (req: AdminRequest, res:Response)=> {
    try{
        console.log("processSignup")

        const newMember : MemberInput = req.body
        newMember.memberType = MemberType.LIBRARY

        const result = await memberService.processSignup(newMember)

        req.session.member = result
        req.session.save(function(){
            res.redirect("/admin/product/all")
        })
        
    }
   catch (error) {
        console.log('error processed login:', error)
         const massage = error instanceof Error ? error.message : Message.SOMETHING_WENT_WRONG
        res.send(`<script>alert("${massage}"); window.location.replace("/admin.signup")</script>`)
    }

}




libraryController.logout = async (req: Request, res:Response)=> {
    try{
       console.log('logout')
       req.session.destroy(function(){
        res.redirect("/admin")
       })
    }
    catch(error){
        console.log("ERROR: logout", error)
        res.redirect("/admin")

    }
}



export default libraryController