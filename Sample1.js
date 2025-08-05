//let http=require('http')
let express = require('express')// using express
let path = require('path')//to tell directory 
let bodyParser = require('body-parser')//get input from body
let app = express()//changing express as function
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'Views'))
let adminRouter = require('./routers/admin')// add product page
let shopRouter = require('./routers/shop')// shop page
let errorController=require('./controller/errorController')
app.use(express.static(path.join(__dirname, 'public')))//css static path
app.use(bodyParser.urlencoded())
app.use(adminRouter.router)//converting to function
app.use(shopRouter)
app.use(errorController.error404)
//let server=http.createServer(app)
app.listen(3000)


