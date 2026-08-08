import express from "express";
import libraryController from "./controller/libraryController";
import {makeImageUploader} from "./libs/utils/uploader";
import authorController from "./controller/authorController";
import categoryController from "./controller/categoryController";
import bookController from "./controller/bookController";

const routerAdmin = express.Router();


routerAdmin.get("/", libraryController.goHome )


routerAdmin
.get("/login", libraryController.getLogin )
.post("/login", libraryController.processLogin)


routerAdmin
.get("/signup", libraryController.getSignup)
.post("/signup",makeImageUploader('members').single('memberImage'), libraryController.processSignup)

routerAdmin
.get("/logout", libraryController.logout)

routerAdmin
.get("/user/all",libraryController.verifyLibrary, libraryController.getUsers)
.post("/user/edit", libraryController.verifyLibrary,
    libraryController.updateChosenUser)


/*Author*/

routerAdmin
.post("/author/create", libraryController.verifyLibrary,
    makeImageUploader("authors").single("authorImage"),
authorController.createNewAuthor
)

routerAdmin
.get("/author/all", libraryController.verifyLibrary, authorController.getAuthors)
.post("/author/edit", libraryController.verifyLibrary, authorController.updateChosenAuthor)



/*categories*/

routerAdmin
.get("/category/all", libraryController.verifyLibrary, categoryController.getCategories)
.post("/category/edit", libraryController.verifyLibrary, categoryController.updateChosenCategory)
.post("/category/create", libraryController.verifyLibrary, categoryController.createNewCategory)
.post("/category/delete", libraryController.verifyLibrary, categoryController.removeChosenCategory)


routerAdmin
.get("/books/all", libraryController.verifyLibrary, bookController.getBooks)
.post("/book/edit", libraryController.verifyLibrary, bookController.updateChosenBook)
.post("/book/create", libraryController.verifyLibrary, bookController.createNewBook)

export default routerAdmin 