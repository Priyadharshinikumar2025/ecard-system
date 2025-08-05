let express=require('express')
let router=express.Router()
let path=require('path')
let shopController=require('../controller/shopController')
router.get('/',shopController.home_page)
router.get('/product-details',shopController.product_details)
router.get('/cart',shopController.cart)
router.post('/cart',shopController.post_cart)
router.get('/product/:productId',shopController.view_product)

router.post('/delete-cart-items',shopController.post_cart_delete)


module.exports=router