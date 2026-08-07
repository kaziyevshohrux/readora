import { NextFunction, Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import session from "express-session"
import Errors, { HttpCode, Message } from "../libs/Errors"
import AuthorService from "../models/Author.Service"
import { AuthorInput } from "../libs/types/author"

const authorController : T= {}
const authorService = new AuthorService()


authorController.createNewAuthor = async (
  req: Request,
  res: Response,
) => {
  try {


    const data: AuthorInput = req.body;
     

    if(req.file){
        data.authorImage = req.file.path.replace(/\\/g, "/")
    }
    console.log("data:", data);

    await authorService.createNewAuthor(data);

    res.send(`
      <script>
        alert("Successful creation");
        window.location.replace("/admin/author/all");
      </script>
    `);
  } catch (err) {
    console.log("createNewAuthor: controller", err);
    res.json({ state: "fail", message: err });
  }
}

authorController.getAuthors = async (req: Request, res:Response)=> {
    try{
        console.log("getAuthors")
        const result = await authorService.getAuthors()
        res.render("authors", {authors: result})
    }
    catch(error){
        console.log("ERROR: getAuthors", error)
        res.redirect("/admin/login")

    }
}



authorController.updateChosenAuthor = async (req: Request, res:Response)=> {
    try{
       const result = await authorService.updateChosenUser(req.body)

      res.status(HttpCode.OK).json({data: result})
    }
    catch(error){
        console.log("ERROR: updateChosenAuthor", error)
        if(error instanceof Errors) res.status((error.code)).json(error)
            else res.status(Errors.standard.code).json(Errors.standard)

    }
}


export default authorController