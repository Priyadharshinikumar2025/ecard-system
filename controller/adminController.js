let productModel=require('../model/product')
exports.get_add_product=(req,resp,next)=>{
    
        resp.render("admin/add-product",{
            pageTitle:'add-product',
            path:'/add-product',
            edit:false
        })

    
}



exports.post_add_product=(req,resp,next)=>{
     
     //console.log(req.body);
    //products.push({title:req.body.title})
    //console.log(products);
     let title= req.body.title
    let imageUrl=req.body.imageUrl
    let desc=req.body.desc
    let price=req.body.price
    let delivery=req.body.delivery
    //                       tit,imageUrl,desc,price,delivery
    let prod=new productModel(null,title,imageUrl,desc,price,delivery);// cookies
    prod.save();
    resp.redirect('/')
}

exports.edit_product=(req,resp,next)=>{
    productModel.fetch((revproduct)=>{
    resp.render('admin/edit-product',{
        pageTitle:"edit-product",
        path:'/edit-product',
        products:revproduct
    })
    })
}

exports.edit_page=(req,resp,next)=>{
    let editMode=req.query.edit
    let proId=req.params.productId
    productModel.findById(proId,(product)=>{
    resp.render("admin/add-product",{
        pageTitle:'edit_product',
        path:'/edit',
        edit:editMode,
        products:product
    })
    })
}

exports.edit_pageSave=(req,resp,next)=>{
    let id= req.body.productId;
    let updatedtitle=req.body.title
    let updatedImageUrl=req.body.imageUrl
    let updatedDesc= req.body.desc
    let updatedPrice=req.body.price
    let updatedDelivery=req.body.delivery

    let updatedProducts=new productModel(id,updatedtitle,updatedImageUrl,updatedDesc,updatedPrice,updatedDelivery)
    updatedProducts.save()

    resp.redirect('/edit-product')
}

exports.deleteProduct=(req,resp,next)=>{
    let prodId=req.body.productId
    
    productModel.deleteById(prodId)
    resp.redirect('/edit-product')

}