import exprss from "express";
import { googleAuth, logout } from "../controller/auth.controller.js";

const authRouter = exprss.Router();



authRouter.post("/google",googleAuth)
authRouter.get("/logout",logout)

export default authRouter;