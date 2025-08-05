let products=[]// [{title=cookies}]
let path=require('path')
let fs=require('fs')
let p=path.join(path.dirname(require.main.filename),'data','product.json')
let cartModel = require('./cart')

let readTheData=(cb)=>[
    fs.readFile(p,(err,fileContent)=>{
        if(err){
            return cb([])
        }
        cb(JSON.parse(fileContent))
    })
]
module.exports=class ProductModel{
    //constructor
    constructor(id,tit,imageUrl,desc,price,delivery){// cookies
        this.id=id;// 123
        this.title=tit// pen1 
        this.imageUrl=imageUrl//
        this.desc=desc// smooth and soft 
        this.price=price//  45  
        this.delivery=delivery//  free delivery  
    }

   save(){
       
        
        // fs.readFile(p,(err,fileContent)=>{
        //     if(!err){
        //         // []   ={}->[]
        //         products=JSON.parse(fileContent)
        //     }
        //     products.push(this)//[]=>{}
        //     fs.writeFile(p,JSON.stringify(products),(err)=>{
        //         console.log(err);    
        //     })
        // })

        readTheData((products)=>{
            if(this.id){// 123                                           123          123
                let existingProductIndex = products.findIndex((prod)=>prod.id == this.id )//0
                let updatedProduct=[...products]// 0,1,2,3,4
                updatedProduct[existingProductIndex]=this

                fs.writeFile(p,JSON.stringify(updatedProduct),(err)=>{
                    console.log(err);
                })
            }
            else{
                this.id=Math.random().toString()
                products.push(this)
            fs.writeFile(p,JSON.stringify(products),(err)=>{
                console.log(err);})
            }

            
        })
         
   }

   static fetch(cb){// all product
     
       readTheData(cb)
   
   }

   static findById(id,cb){
        readTheData((products)=>{
            let prodId= products.find((product)=>product.id==id)
            cb(prodId)
        })
   }

   static deleteById(id){
        readTheData((products)=>{
            let product=products.find(pro=>pro.id==id)
            let updatedProduct=products.filter(pro=>pro.id != id)
            fs.writeFile(p,JSON.stringify(updatedProduct),err=>{
                console.log(err);
                if(!err){
                    cartModel.delete(id,product.price)
                }
            })
        })
   }

}

