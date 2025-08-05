let express=require('express')
let path=require('path')
let router=express.Router()
let adminController=require('../controller/adminController')
router.get('/add-product',adminController.get_add_product)
    
router.post("/product",adminController.post_add_product)

router.get('/edit-product',adminController.edit_product)

router.get("/edit-product/:productId",adminController.edit_page)

router.post("/update-product",adminController.edit_pageSave)

router.post('/delete-product',adminController.deleteProduct)

module.exports={
    router:router
   
}