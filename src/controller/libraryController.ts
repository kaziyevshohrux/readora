import { NextFunction, Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"
import session from "express-session"
import Errors, { HttpCode, Message } from "../libs/Errors"

const libraryController : T= {}
const memberService = new MemberService()

import "express-session";
import { Member } from "../libs/types/member";

declare module "express-session" {
    interface SessionData {
        member?: Member;
    }
}

libraryController.goHome=( req: Request, res: Response)=>{
    try{
        res.render("home")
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



libraryController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log('log body', req.body)
        const input : LoginInput = req.body
        const result = await memberService.processLogin(input)
        req.session.member = result ;
        req.session.save(function(){
        res.redirect("/admin/books/all")
    });
       
        
    } catch (error) {
        console.log('error processed login:', error)
         const massage = error instanceof Error ? error.message : Message.SOMETHING_WENT_WRONG
        res.send(`<script>alert("${massage}"); window.location.replace("/admin")</script>`)
    }
};

libraryController.processSignup= async (req: AdminRequest, res:Response)=> {
    try{
        console.log("processSignup")
        const file = req.file
        if(!file) throw new Errors(HttpCode.UNAUTHORIZED, Message.SOMETHING_WENT_WRONG)
    

        const newMember : MemberInput = req.body
        newMember.memberImage = file?.path.replace(/\\/g, '/')
        newMember.memberType = MemberType.LIBRARY

        const result = await memberService.processSignup(newMember)

        req.session.member = result
        req.session.save(function(){
            res.redirect("/admin/books/all")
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

libraryController.getUsers = async (req: Request, res:Response)=> {
    try{
        console.log("getUSers")
        const result = await memberService.getUsers()
        res.render("users", {users: result})
    }
    catch(error){
        console.log("ERROR: getUsers", error)
        res.redirect("/admin/login")

    }
}

libraryController.updateChosenUser = async (req: Request, res:Response)=> {
    try{
       const result = await memberService.updateChosenUser(req.body)

      res.status(HttpCode.OK).json({data: result})
    }
    catch(error){
        console.log("ERROR: updateChosenUser", error)
        if(error instanceof Errors) res.status((error.code)).json(error)
            else res.status(Errors.standard.code).json(Errors.standard)

    }
}

libraryController.verifyLibrary = (
    req: AdminRequest, 
    res: Response, 
    next: NextFunction) => {

        if (req.session?.member?.memberType === MemberType.LIBRARY) {
            req.member = req.session.member
            next()
        } else {
            let massage= Message.NOT_AUTHENTICATION
            res.send(`<script> alert("${massage}"); window.location.replace('/admin/login')</script>`)

        }
    };


export default libraryController