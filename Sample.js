let http=require('http')
let express=require('express')
let app=express()
let bodyParser=require('body-parser')
app.use(bodyParser.urlencoded())

app.use('/message',(req,resp,next)=>{
    resp.send(`<html>
        <head><title>message</title>
        </head>
        <body>
        <form action="/product" method="post">
        <label>enter product name</label>
        <input type="text" name="title" />
        <button>submit</button>
        </form>
        </body>
        </html>
        `)
})


app.use('/product',(req,resp,next)=>{
    console.log(req.body);
    resp.redirect('/');
})


app.use('/',(req,resp,next)=>{
    resp.send(`<html>
        <head><title>home</title>
        </head>
        <body>
        <h1>this is home page</h1>
        </body>
        </html>
        `)
})

let server=http.createServer(app)
server.listen(3000)