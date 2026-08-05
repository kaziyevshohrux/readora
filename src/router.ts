import express from "express";
import memberController from "./controller/memberController";


const router = express.Router();

router
.post('/member/login', memberController.login)

router
.post('/member/signup', memberController.signup)


export default router