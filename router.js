const express=require("express")
const multerConfig = require("./Middleware/mulerMiddleware")
const { addMenuController, getMenuController } = require("./Controller/menuController")

const routes= new express.Router()

routes.post("/add-menu",multerConfig.single("image"),addMenuController)

routes.get("/get-menu",getMenuController)
module.exports=routes