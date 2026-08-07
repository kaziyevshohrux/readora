import express from "express";
import libraryController from "./controller/libraryController";
import makeUploader from "./libs/utils/uploader";
import authorController from "./controller/authorController";

const routerAdmin = express.Router();


routerAdmin.get("/", libraryController.goHome )


routerAdmin
.get("/login", libraryController.getLogin )
.post("/login", libraryController.processLogin)


routerAdmin
.get("/signup", libraryController.getSignup)
.post("/signup",makeUploader('members').single('memberImage'), libraryController.processSignup)

routerAdmin
.get("/logout", libraryController.logout)

routerAdmin
.get("/user/all",libraryController.verifyLibrary, libraryController.getUsers)
.post("/user/edit", libraryController.verifyLibrary,
    libraryController.updateChosenUser)


/*Author*/

routerAdmin
.post("/author/create", libraryController.verifyLibrary,
    makeUploader("authors").single("authorImage"),
authorController.createNewAuthor
)

routerAdmin
.get("/author/all", libraryController.verifyLibrary, authorController.getAuthors)
.post("/author/edit", libraryController.verifyLibrary, authorController.updateChosenAuthor)

export default routerAdmin 