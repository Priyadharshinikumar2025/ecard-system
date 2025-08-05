let path=require('path')
let fs=require('fs')

let p = path.join(path.dirname(require.main.filename),'data','cart.json')

module.exports=class cartModel{
    static addProduct(id,productPrice){//123
        fs.readFile(p,(err,fileContent)=>{
            let cart={products:[], totalPrice:0}// products:[{id:123,qty:4},{id:765,qty:1},{id:127,qty:1}]
            if(!err){
                cart=JSON.parse(fileContent)
            }
            let existingProductIndex=cart.products.findIndex((prod)=>prod.id==id)//0
            let existingProduct= cart.products[existingProductIndex]//{id:123,qty:3}
            let updatedProduct;
            if(existingProduct){
                updatedProduct={...existingProduct}//{id:123,qty:3}]
                updatedProduct.qty = updatedProduct.qty+1//{id:123,qty:4}]
                cart.products[existingProductIndex]=updatedProduct
            }
            else{
                updatedProduct={id:id,qty:1};// {id:127,qty:1}
                cart.products.push(updatedProduct);
            }
            cart.totalPrice= parseInt(cart.totalPrice)+parseInt(productPrice)
            fs.writeFile(p,JSON.stringify(cart),err=>{
                console.log(err);
            })
        }) 
    }
    static delete(id,price){
        fs.readFile(p,(err,fileContent)=>{
            if(err){
                return
            }
            let updatedProduct=JSON.parse(fileContent.toString());// {"products":[],"totalPrice":0}

            let product= updatedProduct.products.find(pro=>pro.id==id)//{"id":"0.5497003458158614","qty":3}
            if(!product){
                return
            }

            let productQty=product.qty;
            updatedProduct.products=updatedProduct.products.filter(pro=> pro.id !=id)
            updatedProduct.totalPrice -= productQty*price

            fs.writeFile(p,JSON.stringify(updatedProduct),err=>{
                console.log(err);
            })



        })
    }

    static cart_product(cb){
        fs.readFile(p,(err,fileContent)=>{
            if(err){
                cb(null)
            }
            else{
                let cart= JSON.parse(fileContent)
                cb(cart)
            }
        })
    }
}