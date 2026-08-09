import { NextFunction, Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum"
import session from "express-session"
import Errors, { HttpCode, Message } from "../libs/Errors"
import BookService from "../models/Book.service"
import { BookInput } from "../libs/types/book"


const bookController : T = {}
const bookService = new BookService()

bookController.getAllBooks = async (req: Request, res:Response)=> {
    try{
        console.log("getAllBooks")
        const result = await bookService.getAllBooks()
        res.render("books", {books: result})
    }
    catch(error){
        console.log("ERROR: getBooks", error)
        if (error instanceof Errors) res.status(error.code).json(error);
    else res.status(Errors.standard.code).json(Errors.standard);

    }
}

bookController.updateChosenBook = async (req: Request, res:Response)=> {
    try{
        console.log("updateChosenBook")
        const id = req.params.id

        const result = await bookService.updateChosenBook(id, req.body)

        res.status(HttpCode.OK).json({data: result})

    }
    catch(error){
        console.log("ERROR: updateChosenBook", error)
        res.redirect("/admin/login")

    }
}

bookController.createNewBook = async (req: Request, res:Response)=> {
    try{
        console.log("createNewBook")
      const files = req.files as {
    [fieldname: string]: Express.Multer.File[];
};

const data: BookInput = req.body;

if (!files.bookCoverImage?.length) {
    throw new Errors(
        HttpCode.BAD_REQUEST,
        Message.CREATE_FAILED
    );
}

data.bookCoverImage = files.bookCoverImage[0]
    .path
    .replace(/\\/g, "/");

data.bookImages = files.bookImages?.map((file) =>
    file.path.replace(/\\/g, "/")
) ?? [];

data.bookFile = files.bookFile?.[0]?.path
    .replace(/\\/g, "/");

data.bookAudio = files.bookAudio?.[0]?.path
    .replace(/\\/g, "/");


    await bookService.createNewBook(data)

        res.send(
            `<script> alert("Sucessfully created"; window.location.replace("admin/books/all")`)
    }
    catch(error){
        console.log("ERROR: createNewBook", error)
        const massage = error instanceof Errors ? error.message : Message.SOMETHING_WENT_WRONG
       res.send(
            `<script> alert("${massage}"; window.location.replace("admin/books/all")`)
    }
    
}




export  default bookController