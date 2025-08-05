let productModel=require('../model/product')
let cartModel=require('../model/cart')
exports.home_page=(req,resp,next)=>{
    productModel.fetch((productDetails)=>{
        resp.render('shop/shop',{
            pageTitle:'shop',
            path:'/shop',
            products:productDetails
        }) 
    })//{title:cookies}
    
}
exports.product_details=(req,resp,next)=>{
    productModel.fetch((revproduct)=>{
    resp.render('shop/product-details',{
        pageTitle:'product-details',
        path:'/product-details',
        products:revproduct
    })
    })
}

exports.cart=(req,resp,next)=>{
     
        cartModel.cart_product((cart)=>{// cart={"products":[{"id":"0.985469692823667","qty":3}],"totalPrice":135}
            productModel.fetch((products)=>{// n products
                const cartProducts=[];

                for(const product of products ){
                    let cartProductData= cart.products.find(pro=>pro.id==product.id)
                    if(cartProductData){
                        cartProducts.push({
                            products:product,
                            qty:cartProductData.qty
                        })
                    }
                }
                resp.render('shop/cart',{
                    pageTitle:'cart',
                    path:'/cart',
                    products:cartProducts,
                    productPrice:cart.totalPrice
                })
              

            })
        }) 
  
        
       

}

exports.view_product=(req,resp,next)=>{

    let proId=req.params.productId
    productModel.findById(proId,(product)=>{
        resp.render('shop/product-list',{
            pageTitle:'view-product',
            path:'/view',
            products:product
        })
    })
    
}
exports.post_cart=(req,resp,next)=>{
    let proId=req.body.productId
    productModel.findById(proId,(prod)=>{
        cartModel.addProduct(proId,prod.price)
    })
    
    resp.redirect('/')
}
exports.post_cart_delete =(req,resp,next)=>{
        const prodId = req.body.productId
        productModel.findById(prodId,(product)=>{// id,imageurl,title,desc,pric...
            cartModel.delete(prodId,product.price)
            resp.redirect('/cart')
        })
}

/* products=[
    products:{
        id:w

    }
]

*/