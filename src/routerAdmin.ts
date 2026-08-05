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
.post("/logout", libraryController.logout)



export default routerAdmin