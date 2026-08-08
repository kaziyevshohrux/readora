import { NextFunction, Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"
import session from "express-session"
import Errors, { HttpCode, Message } from "../libs/Errors"
import BookService from "../models/Book.service"


const bookController : T = {}
const bookService = new BookService()

bookController.getBooks = async (req: Request, res:Response)=> {
    try{
        console.log("getBooks")
        
        res.render("books")
    }
    catch(error){
        console.log("ERROR: getBooks", error)
        res.redirect("/admin/login")

    }
}

bookController.updateChosenBook = async (req: Request, res:Response)=> {
    try{
        console.log("updateChosenBook")
        res.render("books")
    }
    catch(error){
        console.log("ERROR: updateChosenBook", error)
        res.redirect("/admin/login")

    }
}

bookController.createNewBook = async (req: Request, res:Response)=> {
    try{
        console.log("createNewBook")
        res.render("books")
    }
    catch(error){
        console.log("ERROR: createNewBook", error)
        res.redirect("/admin/login")

    }
}




export  default bookController