import { Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { LoginInput, Member, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"
import Errors, { HttpCode } from "../libs/Errors"

const memberController : T= {}
const memberService = new MemberService()



memberController.login= async(req: Request, res:Response)=>{
    try{
        const input : LoginInput = req.body
        const result = await memberService.processLogin(input)
        res.status(HttpCode.CREATED).json({member: result })
    }
    catch(error){
        console.log("ERROT: login" , error)
        //res.redirect("admin/")
    }
}

memberController.signup= async (req: Request, res:Response)=> {
    try{
        console.log("signup")

        const input : MemberInput = req.body
        const result : Member = await memberService.signup(input)

        console.log('result', result )

        
       res.status(HttpCode.CREATED).json({member: result})
    }
    catch(error){
        console.log('error , signup :', error)
        if(error instanceof Errors) res.status((error.code)).json(error)
            else res.status(Errors.standard.code).json(Errors.standard)

}

}
export default memberController
