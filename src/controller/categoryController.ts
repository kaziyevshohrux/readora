import { NextFunction, Request, Response } from "express"
import { T } from "../libs/types/common"
import MemberService from "../models/Member.Service"
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member"
import session from "express-session"
import Errors, { HttpCode, Message } from "../libs/Errors"
import AuthorService from "../models/Author.Service"
import { AuthorInput } from "../libs/types/author"
import CategoryService from "../models/Category.Service"
import { CategoryInput } from "../libs/types/category"

const categoryController : T= {}
const categoryService = new CategoryService()

categoryController.createNewCategory = async (
  req: Request,
  res: Response,
) => {
  try {
    console.log("req.body:", req.body)
    const data: CategoryInput = req.body;

    await categoryService.createNewCategory(data);   //  tuzatildi

    res.send(`
      <script>
        alert("Successful creation");
        window.location.replace("/admin/category/all");
      </script>
    `);
  } catch (err) {
    console.log("createNewCategory: controller:::::::", err);
    res.json({ state: "fail", message: err instanceof Error ? err.message : String(err) });
  }
};

categoryController.getCategories = async (req: Request, res: Response) => {
  try {
    const result = await categoryService.getCategories();
    res.render("categories", { categories: result });
  } catch (error) {
    console.log("ERROR: getCategories", error);

    if (error instanceof Errors && error.code === HttpCode.NOT_FOUND) {
      // ma'lumot yo'q — bo'sh ro'yxat bilan sahifani ko'rsatish, xato emas
      return res.render("categories", { categories: [] });
    }

    res.status(500).render("error", { message: "Internal server error" });
    // yoki: res.status(500).send("Server xatosi yuz berdi");
  }
};



categoryController.updateChosenCategory = async (req: Request, res:Response)=> {
    try{
       const result = await categoryService.updateChosenCategory(req.body)

      res.status(HttpCode.OK).json({data: result})
    }
    catch(error){
        console.log("ERROR: updateChosenCategory", error)
        if(error instanceof Errors) res.status((error.code)).json(error)
            else res.status(Errors.standard.code).json(Errors.standard)

    }
}

categoryController.removeChosenCategory = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.body;
    await categoryService.removeChosenCategory(categoryId);

    res.send(`
      <script>
        alert("Successful removed");
        window.location.replace("/admin/category/all");
      </script>
    `);
  } catch (error) {
    console.log("ERROR: removeChosenCategory", error);
    if (error instanceof Errors) res.status(error.code).json(error);
    else res.status(Errors.standard.code).json(Errors.standard);
  }

};




export default categoryController