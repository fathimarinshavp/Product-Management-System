import { Router } from 'express'
import auth from './middle/auth.js'

import { Register,Login,AddProduct,GetProduct,DeleteProduct,UpdateProduct,GetsingleProduct } from './reqhandler.js'
const router = Router()
router.route('/Register').post(Register)
router.route('/Login').post(Login)

router.post("/products", auth,AddProduct);
router.get("/products", auth, GetProduct);
router.get("/products/:id", auth, GetsingleProduct);
router.put("/products/:id", auth, UpdateProduct);
router.delete("/products/:id", auth, DeleteProduct);

export default router