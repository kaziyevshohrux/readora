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
};


export default authorController