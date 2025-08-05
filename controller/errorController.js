exports.error404=(req,resp,next)=>{
    resp.status(404).render('Not-found',{
        pageTitle:"not-found",
        path:'/not-found'
    })
}
