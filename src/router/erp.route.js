import { Router } from "express";
import controller from "../controller/erp.controller.js"

const route = Router();

route
    .post("/",controller.create)
    .get('/', controller.findAll)
    .get('/:id',controller.findOne)
    .put('/:id', controller.update)
    .delete('/:id', controller.remove)


export default route;