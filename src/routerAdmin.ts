import express from "express";
import libraryController from "./controller/libraryController";


const routerAdmin = express.Router();


routerAdmin.get("/", libraryController.goHome )


routerAdmin
.get("/login", libraryController.getLogin )
.post("/login", libraryController.processLogin)


routerAdmin
.get("/signup", libraryController.getSignup)
.post("/signup", libraryController.processSignup)

routerAdmin
.get("/logout", libraryController.logout)

routerAdmin
.get("/user/all",libraryController.verifyRestaurant, libraryController.getUsers)
.post("/user/edit", libraryController.verifyRestaurant,
    libraryController.updateChosenUser)


export default routerAdmin