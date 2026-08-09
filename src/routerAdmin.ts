import express from "express";
import libraryController from "./controller/libraryController";
import {makeBookUploader, makeImageUploader} from "./libs/utils/uploader";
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
.post("/logout", libraryController.logout)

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
.get("/books/all", libraryController.verifyLibrary, bookController.getAllBooks)
.post("/book/edit/:id", libraryController.verifyLibrary, bookController.updateChosenBook)

.post(
    "/book/create",
    libraryController.verifyLibrary,makeBookUploader().fields([
        { name: "bookCoverImage", maxCount: 1 },
        { name: "bookImages", maxCount: 5 },
        { name: "bookFile", maxCount: 1 },
        { name: "bookAudio", maxCount: 1 },
    ]),
    bookController.createNewBook
)
export default routerAdmin 